import java.io.*;
import java.util.*;
import java.util.concurrent.locks.*;

public class Main {
    static final StringBuilder OUT = new StringBuilder();

    static class Machine {
        private final int limit;
        private final ReentrantLock lock;
        final List<String> seen = Collections.synchronizedList(new ArrayList<>());
        volatile Runnable during;

        Machine(int limit, ReentrantLock lock) {
            this.limit = limit;
            this.lock = lock;
        }

        void stamp(int ticket, int w) {
            Runnable hook = during;
            during = null;
            if (hook != null) hook.run();
            int holds = lock.getHoldCount();
            if (w > limit) {
                seen.add("jam@" + holds);
                throw new IllegalStateException("jam");
            }
            seen.add(ticket + "@" + holds);
        }
    }

    static class Counter {
        private final ReentrantLock lock;
        private final Machine machine;
        private int next = 1;

        Counter(ReentrantLock lock, Machine machine) {
            this.lock = lock;
            this.machine = machine;
        }

        void send(int w) {
            lock.lock();
            try {
                machine.stamp(next, w);
                next++;
            } finally {
                lock.unlock();
            }
        }

        void sendBag(int[] w) {
            lock.lock();
            try {
                for (int x : w) send(x);
            } finally {
                lock.unlock();
            }
        }
    }

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        System.exit(0);
    }

    static Thread worker(Runnable body) {
        Thread t = new Thread(() -> {
            try {
                body.run();
            } catch (IllegalStateException jam) {
                // the machine jammed: the request ends here
            } catch (Throwable e) {
                OUT.append("crash ");
            }
        });
        t.setDaemon(true);
        return t;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String[] head = in.readLine().trim().split(" ");
        int limit = Integer.parseInt(head[0]);
        int q = Integer.parseInt(head[1]);
        ReentrantLock lock = new ReentrantLock(true);
        Machine machine = new Machine(limit, lock);
        Counter counter = new Counter(lock, machine);
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split(" ");
            Thread rival = null;
            int len = p.length;
            if (len >= 3 && p[len - 2].equals("+")) {
                int r = Integer.parseInt(p[len - 1]);
                rival = worker(() -> counter.send(r));
                len -= 2;
            }
            Thread main;
            if (p[0].equals("S")) {
                int w = Integer.parseInt(p[1]);
                main = worker(() -> counter.send(w));
            } else {
                int[] w = new int[len - 2];
                for (int j = 2; j < len; j++) w[j - 2] = Integer.parseInt(p[j]);
                main = worker(() -> counter.sendBag(w));
            }
            long end = System.nanoTime() + 1_500_000_000L;
            Thread second = rival;
            if (second != null) {
                machine.during = () -> {
                    second.start();
                    // go on only when the rival is queued for the lock or has finished
                    while (!lock.hasQueuedThread(second) && second.getState() != Thread.State.TERMINATED) {
                        if (System.nanoTime() > end) break;
                        Thread.yield();
                    }
                };
            }
            main.start();
            main.join(1500);
            if (second != null) second.join(1500);
            if (main.isAlive() || (second != null && second.isAlive()) || lock.isLocked()) stuck();
            OUT.append(String.join(" ", machine.seen)).append('\n');
            machine.seen.clear();
            machine.during = null;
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
