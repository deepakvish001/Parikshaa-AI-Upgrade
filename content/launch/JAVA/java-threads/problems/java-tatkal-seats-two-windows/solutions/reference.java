import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    static class SeatBox {
        private final AtomicInteger seats;
        volatile CyclicBarrier meet;
        volatile boolean alone = false;
        private final ThreadLocal<Boolean> met = ThreadLocal.withInitial(() -> false);

        SeatBox(int s) {
            seats = new AtomicInteger(s);
        }

        // the first read of each window waits for the other window
        int get() {
            int v = seats.get();
            CyclicBarrier b = meet;
            if (b != null && !alone && !met.get()) {
                met.set(true);
                try {
                    b.await(700, TimeUnit.MILLISECONDS);
                } catch (Exception e) {
                    alone = true;
                }
            }
            return v;
        }

        boolean compareAndSet(int expected, int update) {
            return seats.compareAndSet(expected, update);
        }

        void set(int v) {
            seats.set(v);
        }

        int addAndGet(int d) {
            return seats.addAndGet(d);
        }

        int getAndAdd(int d) {
            return seats.getAndAdd(d);
        }

        int left() {
            return seats.get();
        }
    }

    static boolean book(SeatBox seats, int k) {
        while (true) {
            int old = seats.get();
            if (old < k) return false;
            if (seats.compareAndSet(old, old - k)) return true;
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String[] first = in.readLine().trim().split(" ");
        SeatBox box = new SeatBox(Integer.parseInt(first[0]));
        int q = Integer.parseInt(first[1]);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split(" ");
            int w = Integer.parseInt(p[0]);
            int k = Integer.parseInt(p[1]);
            box.meet = w == 2 ? new CyclicBarrier(2) : null;
            AtomicInteger got = new AtomicInteger();
            Thread[] windows = new Thread[w];
            for (int j = 0; j < w; j++) {
                windows[j] = new Thread(() -> {
                    if (book(box, k)) got.incrementAndGet();
                });
                windows[j].setDaemon(true);
                windows[j].start();
            }
            for (Thread t : windows) {
                t.join(3000);
                if (t.isAlive()) {
                    System.out.println("a window is stuck");
                    System.exit(0);
                }
            }
            out.append(got.get()).append(' ').append(box.left()).append('\n');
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
