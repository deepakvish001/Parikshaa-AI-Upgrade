import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    static class Departure {
        private final CountDownLatch latch;
        private final Set<Integer> seen = ConcurrentHashMap.newKeySet();
        private final AtomicInteger total = new AtomicInteger();

        Departure(int k) {
            latch = new CountDownLatch(k + 1);
        }

        void report(int coach, int faults) {
            if (seen.add(coach)) {
                total.addAndGet(faults);
                latch.countDown();
            }
        }

        long left() {
            return latch.getCount();
        }

        int waitAndTotal() throws InterruptedException {
            latch.await();
            return total.get();
        }
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("stuck");
        System.exit(0);
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            String[] head = in.readLine().trim().split(" ");
            int k = Integer.parseInt(head[0]);
            int m = Integer.parseInt(head[1]);
            Departure train = new Departure(k);
            int[] total = {-1};
            Thread master = new Thread(() -> {
                try {
                    total[0] = train.waitAndTotal();
                } catch (InterruptedException e) {
                    total[0] = -2;
                }
            });
            master.setDaemon(true);
            master.start();
            // wait until the station master is asleep (or has already left)
            long end = System.nanoTime() + 1_000_000_000L;
            while (master.getState() != Thread.State.WAITING && master.getState() != Thread.State.TERMINATED
                    && master.getState() != Thread.State.TIMED_WAITING && System.nanoTime() < end) {
                Thread.yield();
            }
            if (master.getState() == Thread.State.TERMINATED) OUT.append("left before any report\n");
            boolean[] checked = new boolean[k + 1];
            int missing = k;
            for (int i = 0; i < m; i++) {
                String[] p = in.readLine().trim().split(" ");
                int coach = Integer.parseInt(p[0]);
                int faults = Integer.parseInt(p[1]);
                Thread checker = new Thread(() -> train.report(coach, faults));
                checker.setDaemon(true);
                checker.start();
                checker.join(2000);
                if (checker.isAlive()) stuck();
                OUT.append(train.left());
                if (!checked[coach]) {
                    checked[coach] = true;
                    if (--missing == 0) {
                        master.join(1500);
                        if (master.isAlive()) {
                            OUT.append('\n');
                            stuck();
                        }
                        OUT.append(" go ").append(total[0]);
                    }
                }
                OUT.append('\n');
            }
            if (missing > 0) OUT.append("held\n");
        }
        System.out.print(OUT);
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
