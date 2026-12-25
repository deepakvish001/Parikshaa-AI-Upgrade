import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

interface Stall {
    long set(int i, long before);
}

class Fair {
    static long[] setUp(ExecutorService pool, int[] parent, Stall stall) throws Exception {
        int n = parent.length;
        List<List<Integer>> kids = new ArrayList<>();
        for (int i = 0; i < n; i++) kids.add(new ArrayList<>());
        for (int i = 0; i < n; i++) if (parent[i] >= 0) kids.get(parent[i]).add(i);
        long[] value = new long[n];
        CountDownLatch left = new CountDownLatch(n);
        CountDownLatch[] ready = new CountDownLatch[n];
        for (int i = 0; i < n; i++) ready[i] = new CountDownLatch(1);
        class Job implements Runnable {
            final int i;
            Job(int i) {
                this.i = i;
            }
            public void run() {
                if (parent[i] >= 0) {
                    try {
                        ready[parent[i]].await();
                    } catch (InterruptedException e) {
                        return;
                    }
                }
                value[i] = stall.set(i, parent[i] < 0 ? 0 : value[parent[i]]);
                ready[i].countDown();
                left.countDown();
            }
        }
        for (int i = 0; i < n; i++) pool.execute(new Job(i));
        left.await();
        return value;
    }
}

public class Main {
    static void fail(String why) {
        System.out.println(why);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static boolean resting(Thread t) throws InterruptedException {
        long end = System.nanoTime() + 1_000_000_000L;
        int calm = 0;
        while (calm < 3 && t.isAlive() && System.nanoTime() < end) {
            Thread.sleep(1);
            calm = t.getState() == Thread.State.RUNNABLE ? 0 : calm + 1;
        }
        return t.isAlive();
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt();
        int[] parent = new int[n];
        long[] cost = new long[n];
        int roots = 0;
        for (int i = 0; i < n; i++) {
            parent[i] = in.nextInt();
            if (parent[i] < 0) roots++;
        }
        for (int i = 0; i < n; i++) cost[i] = in.nextLong();
        int rootCount = roots;
        AtomicInteger named = new AtomicInteger();
        ExecutorService pool = Executors.newFixedThreadPool(p, r -> {
            Thread t = new Thread(r, "crew-" + named.incrementAndGet());
            t.setDaemon(true);
            return t;
        });
        AtomicIntegerArray calls = new AtomicIntegerArray(n);
        AtomicIntegerArray done = new AtomicIntegerArray(n);
        AtomicInteger finished = new AtomicInteger();
        AtomicInteger arrived = new AtomicInteger();
        AtomicBoolean looked = new AtomicBoolean();
        CountDownLatch meet = new CountDownLatch(2);
        Thread[] caller = new Thread[1];
        Stall stall = (i, before) -> {
            if (!Thread.currentThread().getName().startsWith("crew-")) fail("NOT ON THE POOL");
            if (calls.incrementAndGet(i) > 1) fail("SET UP TWICE");
            if (parent[i] >= 0 && done.get(parent[i]) == 0) fail("STARTED BEFORE ITS PARENT");
            try {
                if (parent[i] < 0 && rootCount > 1 && arrived.incrementAndGet() <= 2) {
                    meet.countDown();
                    if (!meet.await(700, TimeUnit.MILLISECONDS)) fail("ONE BY ONE");
                }
                if (looked.compareAndSet(false, true) && !resting(caller[0])) fail("RETURNED TOO EARLY");
            } catch (InterruptedException e) {
                fail("INTERRUPTED");
            }
            long value = (3 * before + cost[i]) % 1000000007L;
            done.set(i, 1);
            finished.incrementAndGet();
            return value;
        };
        long[][] result = new long[1][];
        caller[0] = new Thread(() -> {
            try {
                result[0] = Fair.setUp(pool, parent.clone(), stall);
            } catch (Exception e) {
                fail("FAILED " + e.getClass().getSimpleName());
            }
            if (finished.get() != n) fail("RETURNED TOO EARLY");
        });
        caller[0].setDaemon(true);
        caller[0].start();
        int last = -1;
        long since = System.nanoTime();
        while (caller[0].isAlive()) {
            caller[0].join(20);
            if (finished.get() != last) {
                last = finished.get();
                since = System.nanoTime();
            } else if (caller[0].isAlive() && System.nanoTime() - since > 900_000_000L) {
                fail("STUCK");
            }
        }
        StringBuilder out = new StringBuilder();
        for (long v : result[0]) out.append(v).append(' ');
        System.out.println(out.toString().trim());
        pool.shutdownNow();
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
