import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

public class Main {
    static volatile CountDownLatch gate;
    static Vessel[] shelf;

    static final class Vessel {
        private final ReentrantLock lock = new ReentrantLock();

        void take() {
            boolean first = true;
            for (Vessel v : shelf) if (v.lock.isHeldByCurrentThread()) first = false;
            lock.lock();
            CountDownLatch g = gate;
            if (first && g != null) {
                try {
                    g.await();
                } catch (InterruptedException e) {
                    throw new IllegalStateException(e);
                }
            }
        }

        void put() {
            lock.unlock();
        }
    }

    static void shoot(Vessel[] vessels, int[] need, Runnable dish) {
        int[] order = need.clone();
        Arrays.sort(order, 0, 2);
        int taken = 0;
        try {
            for (int v : order) {
                vessels[v].take();
                taken++;
            }
            dish.run();
        } finally {
            for (int i = taken - 1; i >= 0; i--) vessels[order[i]].put();
        }
    }

    static boolean together(int[] a, int[] b) throws InterruptedException {
        CyclicBarrier both = new CyclicBarrier(2);
        AtomicInteger met = new AtomicInteger();
        Runnable dish = () -> {
            try {
                both.await(700, TimeUnit.MILLISECONDS);
                met.incrementAndGet();
            } catch (Exception e) {
                // the other cook never arrived
            }
        };
        Thread x = new Thread(() -> shoot(shelf, a.clone(), dish));
        Thread y = new Thread(() -> shoot(shelf, b.clone(), dish));
        x.setDaemon(true);
        y.setDaemon(true);
        x.start();
        y.start();
        x.join();
        y.join();
        return met.get() == 2;
    }

    static void openWhenSettled(Thread[] cooks, CountDownLatch g) throws InterruptedException {
        int calm = 0;
        for (int poll = 0; poll < 400 && calm < 25; poll++) {
            Thread.sleep(1);
            boolean still = true;
            for (Thread t : cooks) {
                Thread.State s = t.getState();
                if (s != Thread.State.WAITING && s != Thread.State.BLOCKED && s != Thread.State.TERMINATED) still = false;
            }
            calm = still ? calm + 1 : 0;
        }
        g.countDown();
    }

    public static void main(String[] args) throws Exception {
        Thread dog = new Thread(() -> {
            try {
                Thread.sleep(2500);
            } catch (InterruptedException e) {
                return;
            }
            System.out.println("STUCK");
            System.out.flush();
            Runtime.getRuntime().halt(0);
        });
        dog.setDaemon(true);
        dog.start();
        In in = new In();
        int m = in.nextInt(), k = in.nextInt(), r = in.nextInt();
        shelf = new Vessel[m];
        for (int i = 0; i < m; i++) shelf[i] = new Vessel();
        int[][] need = new int[k][];
        int[] minutes = new int[k];
        boolean[] burns = new boolean[k];
        for (int i = 0; i < k; i++) {
            need[i] = new int[in.nextInt()];
            for (int j = 0; j < need[i].length; j++) need[i][j] = in.nextInt();
            minutes[i] = in.nextInt();
            burns[i] = in.nextInt() == 1;
        }
        String pair = "none";
        search:
        for (int i = 0; i < k; i++) {
            for (int j = i + 1; j < k; j++) {
                boolean shared = false;
                for (int a : need[i]) for (int b : need[j]) if (a == b) shared = true;
                if (!shared) {
                    pair = together(need[i], need[j]) ? "yes" : "no";
                    break search;
                }
            }
        }
        System.out.println("together " + pair);
        long[] use = new long[m];
        int[] done = new int[k], burnt = new int[k];
        AtomicInteger faults = new AtomicInteger();
        for (int round = 0; round < r; round++) {
            CountDownLatch g = new CountDownLatch(1);
            gate = g;
            Thread[] cooks = new Thread[k];
            for (int i = 0; i < k; i++) {
                int c = i;
                cooks[i] = new Thread(() -> {
                    Runnable dish = () -> {
                        for (int v = 0; v < m; v++) {
                            boolean wanted = false;
                            for (int w : need[c]) if (w == v) wanted = true;
                            if (wanted != shelf[v].lock.isHeldByCurrentThread()) {
                                faults.incrementAndGet();
                                break;
                            }
                        }
                        for (int w : need[c]) use[w] += minutes[c];
                        if (burns[c]) throw new RuntimeException("burnt");
                    };
                    try {
                        shoot(shelf, need[c].clone(), dish);
                        done[c]++;
                    } catch (RuntimeException e) {
                        burnt[c]++;
                    }
                });
                cooks[i].setDaemon(true);
                cooks[i].start();
            }
            openWhenSettled(cooks, g);
            for (Thread t : cooks) t.join();
        }
        for (int i = 0; i < k; i++) System.out.println("cook " + (i + 1) + " done " + done[i] + " burnt " + burnt[i]);
        StringBuilder sb = new StringBuilder("use");
        for (long u : use) sb.append(' ').append(u);
        System.out.println(sb);
        System.out.println("faults " + faults.get());
        int left = 0;
        for (Vessel v : shelf) if (v.lock.isLocked()) left++;
        System.out.println("left " + left);
        System.out.flush();
        Runtime.getRuntime().halt(0);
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
