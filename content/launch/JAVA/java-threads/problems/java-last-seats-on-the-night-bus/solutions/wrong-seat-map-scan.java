import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.lang.management.*;

class Gate {
    private static volatile Thread[] racers;
    private static volatile int[] rank;
    private static final Set<Thread> arrived = ConcurrentHashMap.newKeySet();

    // Holds a racing thread here until every other racer is here too, is blocked by a lock this thread holds, or has ended.
    // Threads that are here leave one at a time, in the order of their rank.
    static void pause() {
        Thread[] r = racers;
        if (r == null) return;
        Thread me = Thread.currentThread();
        int mine = Arrays.asList(r).indexOf(me);
        if (mine < 0 || !arrived.add(me)) return;
        ThreadMXBean bean = ManagementFactory.getThreadMXBean();
        long end = System.nanoTime() + 1_500_000_000L;
        int[] parked = new int[r.length];
        while (true) {
            boolean go = true;
            for (int j = 0; j < r.length && go; j++) {
                if (j == mine || r[j].getState() == Thread.State.TERMINATED) continue;
                ThreadInfo info = bean.getThreadInfo(r[j].getId());
                if (info != null && info.getLockOwnerId() == me.getId()) continue;
                if (arrived.contains(r[j])) go = rank[j] > rank[mine];
                // A thread parked for a while on a lock without an owner (a semaphore) cannot arrive before we leave.
                else go = r[j].getState() == Thread.State.WAITING && ++parked[j] >= 25;
            }
            if (go) return;
            if (System.nanoTime() > end) fail();
            try {
                Thread.sleep(1);
            } catch (InterruptedException e) {
                fail();
            }
        }
    }

    static void fail() {
        System.out.println("the threads got stuck");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void race(Runnable[] jobs, int[] order) throws InterruptedException {
        Thread[] r = new Thread[jobs.length];
        for (int i = 0; i < jobs.length; i++) {
            r[i] = new Thread(jobs[i], "racer-" + i);
            r[i].setDaemon(true);
        }
        arrived.clear();
        rank = order;
        racers = r;
        for (Thread t : r) t.start();
        for (Thread t : r) {
            t.join(3000);
            if (t.isAlive()) fail();
        }
        racers = null;
    }
}

class Bus {
    private final int seats;
    private int free;
    private boolean[] taken;

    Bus(int seats) {
        this.seats = seats;
        this.free = seats;
        this.taken = new boolean[seats];
    }

    synchronized boolean book(int k) {
        if (k > free) return false;
        Gate.pause();
        free -= k;
        return true;
    }

    synchronized boolean cancel(int k) {
        if (k > seats - free) return false;
        free += k;
        return true;
    }

    synchronized int left() {
        for (int i = 0; i < taken.length; i++) taken[i] = i >= free;
        int count = 0;
        for (int i = 0; i < taken.length; i++) if (!taken[i]) count += 1;
        return count;
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        In in = new In();
        int seats = in.nextInt(), q = in.nextInt();
        Bus bus = new Bus(seats);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int kind = in.nextInt();
            if (kind == 3) {
                int m = in.nextInt(), k = in.nextInt();
                AtomicInteger got = new AtomicInteger();
                Runnable[] jobs = new Runnable[m];
                int[] order = new int[m];
                for (int i = 0; i < m; i++) {
                    order[i] = i;
                    jobs[i] = () -> {
                        if (bus.book(k)) got.incrementAndGet();
                    };
                }
                Gate.race(jobs, order);
                out.append(got.get()).append(' ').append(bus.left()).append('\n');
            } else {
                int k = in.nextInt();
                boolean ok = kind == 1 ? bus.book(k) : bus.cancel(k);
                out.append(ok ? "yes " : "no ").append(bus.left()).append('\n');
            }
        }
        System.out.print(out);
        System.out.flush();
        System.exit(0);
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
