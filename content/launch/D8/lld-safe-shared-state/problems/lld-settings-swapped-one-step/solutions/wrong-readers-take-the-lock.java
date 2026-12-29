import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

interface Edit {
    Map<String, Integer> next(Settings now);
}

final class Settings {
    private final long version;
    private final Map<String, Integer> values;

    Settings(long version, Map<String, Integer> values) {
        this.version = version;
        this.values = Map.copyOf(values);
    }

    long version() { return version; }

    int get(String key) { return values.getOrDefault(key, -1); }

    Map<String, Integer> asMap() { return values; }
}

class SettingsBox {
    private final AtomicReference<Settings> place;

    SettingsBox(Map<String, Integer> first) {
        place = new AtomicReference<>(new Settings(1, first));
    }

    synchronized Settings current() { return place.get(); }

    synchronized Settings update(Edit edit) {
        while (true) {
            Settings now = place.get();
            Settings next = new Settings(now.version() + 1, edit.next(now));
            if (place.compareAndSet(now, next)) return next;
        }
    }
}

// ---- The program around your classes. ----
public class Main {
    static long patience = 1500;

    // Waits until each of these threads has met us, has ended, or waits for a lock.
    static void settle(Collection<Thread> others, Set<Thread> met) {
        long end = System.nanoTime() + 300_000_000L;
        for (int calm = 0; calm < 3 && System.nanoTime() < end; ) {
            boolean still = true;
            for (Thread t : others) {
                Thread.State s = t.getState();
                still &= met.contains(t) || s != Thread.State.NEW && s != Thread.State.RUNNABLE;
            }
            calm = still ? calm + 1 : 0;
            LockSupport.parkNanos(200_000);
        }
    }

    static Map<String, Integer> with(Settings now, String key, int value) {
        Map<String, Integer> all = new HashMap<>(now.asMap());
        all.put(key, value);
        return all;
    }

    static String race(SettingsBox box, String key, int k) throws InterruptedException {
        List<Thread> crowd = new ArrayList<>();
        Set<Thread> met = ConcurrentHashMap.newKeySet();
        for (int i = 0; i < k; i++) {
            crowd.add(new Thread(() -> box.update(now -> {
                int had = Math.max(0, now.get(key));
                met.add(Thread.currentThread());
                settle(crowd, met);
                return with(now, key, had + 1);
            })));
        }
        for (Thread t : crowd) t.start();
        for (Thread t : crowd) t.join();
        Settings now = box.current();
        return now.get(key) + " " + now.version();
    }

    static String peek(SettingsBox box, String key, int value) throws InterruptedException {
        int[] seen = {-9};
        boolean[] free = {false};
        Thread reader = new Thread(() -> seen[0] = box.current().get(key));
        box.update(now -> {
            if (reader.getState() == Thread.State.NEW) reader.start();
            try {
                reader.join(patience);
            } catch (InterruptedException e) {
                throw new IllegalStateException(e);
            }
            free[0] = !reader.isAlive();
            return with(now, key, value);
        });
        if (reader.getState() != Thread.State.NEW) reader.join();
        if (free[0]) return "free " + seen[0] + " " + box.current().get(key);
        patience = 1;
        return "waits";
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Map<String, Integer> first = new HashMap<>(Map.of("rate", 5));
        SettingsBox box = new SettingsBox(first);
        List<Map<String, Integer>> given = new ArrayList<>(List.of(first));
        Settings held = box.current();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            switch (a[0]) {
                case "hold" -> {
                    held = box.current();
                    continue;
                }
                case "set" -> {
                    List<Map<String, Integer>> before = new ArrayList<>(given);
                    given.clear();
                    out.append(box.update(now -> {
                        given.add(with(now, a[1], Integer.parseInt(a[2])));
                        return given.get(given.size() - 1);
                    }).version());
                    for (Map<String, Integer> map : before) map.replaceAll((key, value) -> 777);
                }
                case "get" -> out.append(box.current().get(a[1]));
                case "held" -> out.append(held.version()).append(' ').append(held.get(a[1]));
                case "spoil" -> {
                    try {
                        box.current().asMap().put(a[1], 999);
                    } catch (UnsupportedOperationException e) {
                        // a map that refuses changes is fine
                    }
                    out.append(box.current().get(a[1]));
                }
                case "race" -> out.append(race(box, a[1], Integer.parseInt(a[2])));
                default -> out.append(peek(box, a[1], Integer.parseInt(a[2])));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
