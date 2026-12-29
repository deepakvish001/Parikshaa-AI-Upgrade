import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

interface Rule {
    long next(long now);
}

class CounterBoard {
    private static class Counter {
        long value;
    }

    private final Map<String, Counter> counters = new HashMap<>();

    CounterBoard(List<String> names) {
        for (String name : names) counters.put(name, new Counter());
    }

    long value(String name) {
        Counter c = counters.get(name);
        if (c == null) return -1;
        synchronized (c) {
            return c.value;
        }
    }

    long change(String name, Rule rule) {
        Counter c = counters.get(name);
        if (c == null) return -1;
        long now;
        synchronized (c) {
            now = c.value;
        }
        long next = rule.next(now);
        if (next < 0) return -1;
        synchronized (c) {
            c.value = next;
        }
        return next;
    }

    long take(String name) {
        Counter c = counters.get(name);
        if (c == null) return -1;
        synchronized (c) {
            long had = c.value;
            c.value = 0;
            return had;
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

    static void run(List<Thread> crowd) throws InterruptedException {
        for (Thread t : crowd) t.start();
        for (Thread t : crowd) t.join();
    }

    static String race(CounterBoard board, String name, int k, long limit) throws InterruptedException {
        List<Thread> crowd = new ArrayList<>();
        Set<Thread> met = ConcurrentHashMap.newKeySet();
        AtomicInteger asked = new AtomicInteger(), done = new AtomicInteger();
        Rule rule = now -> {
            asked.incrementAndGet();
            met.add(Thread.currentThread());
            settle(crowd, met);
            return now < limit ? now + 1 : -1;
        };
        for (int i = 0; i < k; i++) {
            crowd.add(new Thread(() -> {
                if (board.change(new String(name), rule) >= 0) done.incrementAndGet();
            }));
        }
        run(crowd);
        return done + " " + asked + " " + board.value(name);
    }

    static String cross(CounterBoard board, String name, long amount) throws InterruptedException {
        long[] got = new long[2];
        Thread taker = new Thread(() -> got[1] = board.take(new String(name)));
        got[0] = board.change(name, now -> {
            if (taker.getState() == Thread.State.NEW) taker.start();
            settle(List.of(taker), Set.of());
            return now + amount;
        });
        if (taker.getState() == Thread.State.NEW) taker.start();
        taker.join();
        return got[0] + " " + got[1] + " " + board.value(name);
    }

    static String pair(CounterBoard board, String... names) throws InterruptedException {
        CountDownLatch bell = new CountDownLatch(2);
        AtomicInteger both = new AtomicInteger();
        List<Thread> crowd = new ArrayList<>();
        for (String name : names) {
            crowd.add(new Thread(() -> board.change(name, now -> {
                bell.countDown();
                try {
                    if (bell.await(patience, TimeUnit.MILLISECONDS)) both.incrementAndGet();
                } catch (InterruptedException e) {
                    return -1;
                }
                return now + 1;
            })));
        }
        run(crowd);
        if (both.get() == 2) return "together";
        patience = 1;
        return "in turn";
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        CounterBoard board = null;
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            if (a[0].equals("board")) {
                List<String> names = new ArrayList<>(Arrays.asList(a).subList(1, a.length));
                board = new CounterBoard(names);
                names.clear();
                continue;
            }
            switch (a[0]) {
                case "value" -> out.append(board.value(a[1]));
                case "take" -> out.append(board.take(a[1]));
                case "add" -> {
                    long amount = Long.parseLong(a[2]), limit = Long.parseLong(a[3]);
                    out.append(board.change(a[1], now -> now + amount <= limit ? now + amount : -1));
                }
                case "race" -> out.append(race(board, a[1], Integer.parseInt(a[2]), Long.parseLong(a[3])));
                case "cross" -> out.append(cross(board, a[1], Long.parseLong(a[2])));
                default -> out.append(pair(board, a[1], a[2]));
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
