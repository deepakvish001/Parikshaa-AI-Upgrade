import java.io.*;
import java.util.*;
import java.lang.management.*;

public class Main {
    static class Shelf {
        private String letter = null;

        synchronized void put(String next) throws InterruptedException {
            while (letter != null) wait();
            letter = next;
            notifyAll();
        }

        synchronized String take() throws InterruptedException {
            while (letter == null) wait();
            String got = letter;
            letter = null;
            notifyAll();
            return got;
        }
    }

    static final ThreadMXBean BEAN = ManagementFactory.getThreadMXBean();
    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("stuck");
        System.exit(0);
    }

    static class Job extends Thread {
        volatile String result;

        Job(Shelf shelf, String letter) {
            setDaemon(true);
            body = () -> {
                try {
                    if (letter == null) {
                        result = "took " + shelf.take();
                    } else {
                        shelf.put(letter);
                        result = "put " + letter;
                    }
                } catch (Throwable e) {
                    result = "error";
                }
            };
        }

        private final Runnable body;

        @Override
        public void run() {
            body.run();
        }

        long waits() {
            ThreadInfo info = BEAN.getThreadInfo(getId());
            return info == null ? -1 : info.getWaitedCount();
        }
    }

    // until the job has finished, or has gone to sleep more than `before` times
    static void settle(Job job, long before) {
        long end = System.nanoTime() + 1_500_000_000L;
        while (true) {
            if (job.getState() == Thread.State.TERMINATED) return;
            if (job.getState() == Thread.State.WAITING && job.waits() > before) return;
            if (System.nanoTime() > end) stuck();
            Thread.yield();
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Shelf shelf = new Shelf();
        Job sleeper = null;
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split(" ");
            if (p[0].equals("B")) {
                if (sleeper == null) {
                    OUT.append("nobody\n");
                    continue;
                }
                long before = sleeper.waits();
                synchronized (shelf) {
                    shelf.notifyAll();
                }
                settle(sleeper, before);
                if (sleeper.getState() == Thread.State.TERMINATED) {
                    OUT.append(sleeper.result).append(" too early\n");
                    sleeper = null;
                } else {
                    OUT.append("sleeps again\n");
                }
                continue;
            }
            Job job = new Job(shelf, p[0].equals("P") ? p[1] : null);
            job.start();
            settle(job, 0);
            if (job.getState() != Thread.State.TERMINATED) {
                OUT.append("waits\n");
                sleeper = job;
                continue;
            }
            OUT.append(job.result);
            if (sleeper != null) {
                sleeper.join(1500);
                if (sleeper.isAlive()) {
                    OUT.append('\n');
                    stuck();
                }
                OUT.append(", then ").append(sleeper.result);
                sleeper = null;
            }
            OUT.append('\n');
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
