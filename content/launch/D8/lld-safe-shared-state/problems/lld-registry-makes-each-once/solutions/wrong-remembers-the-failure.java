import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

final class Service {
    private final String label;

    Service(String label) { this.label = label; }

    String label() { return label; }
}

interface Maker {
    Service make(String key);
}

class ServiceRegistry {
    private static class Slot {
        volatile Service service;
        boolean asked;
    }

    private final Maker maker;
    private final Map<String, Slot> slots = new ConcurrentHashMap<>();

    ServiceRegistry(Maker maker) { this.maker = maker; }

    Service get(String key) {
        Slot slot = slots.computeIfAbsent(key, k -> new Slot());
        synchronized (slot) {
            if (!slot.asked) {
                slot.asked = true;
                slot.service = maker.make(key);
            }
            return slot.service;
        }
    }

    boolean forget(String key) {
        Slot slot = slots.get(key);
        if (slot == null) return false;
        synchronized (slot) {
            boolean had = slot.service != null;
            slot.service = null;
            slot.asked = false;
            return had;
        }
    }

    int size() {
        int kept = 0;
        for (Slot slot : slots.values()) if (slot.service != null) kept++;
        return kept;
    }
}

// ---- The program around your classes. ----
class SlowMaker implements Maker {
    static final Runnable IDLE = () -> {};

    final Map<String, AtomicInteger> calls = new ConcurrentHashMap<>();
    final Set<String> broken = ConcurrentHashMap.newKeySet();
    volatile Runnable whileMaking = IDLE;

    public Service make(String key) {
        int n = calls.computeIfAbsent(key, k -> new AtomicInteger()).incrementAndGet();
        whileMaking.run();
        if (broken.remove(key)) throw new IllegalStateException(key);
        return new Service(key + "#" + n);
    }
}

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

    static String label(Service s) { return s == null ? "none" : s.label(); }

    /** One thread for each key; what they got, in the same order. */
    static Service[] ask(ServiceRegistry registry, List<Thread> crowd, String... keys) throws InterruptedException {
        Service[] got = new Service[keys.length];
        for (int i = 0; i < keys.length; i++) {
            int at = i;
            crowd.add(new Thread(() -> got[at] = registry.get(new String(keys[at]))));
        }
        for (Thread t : crowd) t.start();
        for (Thread t : crowd) t.join();
        return got;
    }

    static String crowd(ServiceRegistry registry, SlowMaker maker, String key, int k) throws InterruptedException {
        List<Thread> crowd = new ArrayList<>();
        Set<Thread> met = ConcurrentHashMap.newKeySet();
        maker.whileMaking = () -> {
            met.add(Thread.currentThread());
            settle(crowd, met);
        };
        String[] keys = new String[k];
        Arrays.fill(keys, key);
        Service[] got = ask(registry, crowd, keys);
        maker.whileMaking = SlowMaker.IDLE;
        Set<Service> different = Collections.newSetFromMap(new IdentityHashMap<>());
        different.addAll(Arrays.asList(got));
        return different.size() + " " + label(got[0]);
    }

    static String pair(ServiceRegistry registry, SlowMaker maker, String a, String b) throws InterruptedException {
        registry.forget(a);
        registry.forget(b);
        CountDownLatch bell = new CountDownLatch(2);
        AtomicInteger both = new AtomicInteger();
        maker.whileMaking = () -> {
            bell.countDown();
            try {
                if (bell.await(patience, TimeUnit.MILLISECONDS)) both.incrementAndGet();
            } catch (InterruptedException e) {
                throw new IllegalStateException(e);
            }
        };
        Service[] got = ask(registry, new ArrayList<>(), a, b);
        maker.whileMaking = SlowMaker.IDLE;
        if (both.get() != 2) patience = 1;
        return (both.get() == 2 ? "together " : "in turn ") + label(got[0]) + " " + label(got[1]);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        SlowMaker maker = new SlowMaker();
        ServiceRegistry registry = new ServiceRegistry(maker);
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            switch (a[0]) {
                case "fail" -> {
                    registry.forget(a[1]);
                    maker.broken.add(a[1]);
                    continue;
                }
                case "get" -> {
                    try {
                        out.append(label(registry.get(a[1])));
                    } catch (IllegalStateException e) {
                        out.append("failed");
                    }
                }
                case "forget" -> out.append(registry.forget(a[1]) ? "yes" : "no");
                case "size" -> out.append(registry.size());
                case "crowd" -> out.append(crowd(registry, maker, a[1], Integer.parseInt(a[2])));
                default -> out.append(pair(registry, maker, a[1], a[2]));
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
