import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

class BlockWork {
    private final CountDownLatch reports;
    private final CountDownLatch powerCut = new CountDownLatch(1);
    private final CountDownLatch finished;

    BlockWork(int gangs) {
        reports = new CountDownLatch(gangs);
        finished = new CountDownLatch(gangs);
    }

    void gang(Runnable report, Runnable work) throws InterruptedException {
        report.run();
        reports.countDown();
        powerCut.await();
        try {
            work.run();
        } finally {
            finished.countDown();
        }
    }

    void controller(Runnable cut, Runnable restore) throws InterruptedException {
        reports.await();
        cut.run();
        powerCut.countDown();
        finished.await();
        restore.run();
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void settle(Thread t) throws InterruptedException {
        long end = System.nanoTime() + 200_000_000L;
        int calm = 0;
        while (calm < 4 && System.nanoTime() < end) {
            Thread.State s = t.getState();
            if (s == Thread.State.TERMINATED) return;
            calm = s == Thread.State.RUNNABLE ? 0 : calm + 1;
            Thread.sleep(1);
        }
    }

    static synchronized void line(String s) {
        out.append(s).append('\n');
    }

    static void night(long[] value) throws InterruptedException {
        int g = value.length;
        BlockWork block = new BlockWork(g);
        AtomicInteger reported = new AtomicInteger(), done = new AtomicInteger(), early = new AtomicInteger(), faults = new AtomicInteger();
        AtomicLong metres = new AtomicLong();
        AtomicBoolean cutDone = new AtomicBoolean();
        Thread controller = new Thread(() -> {
            try {
                block.controller(() -> {
                    line("cut: reported " + reported.get());
                    cutDone.set(true);
                }, () -> line("restore: finished " + done.get() + ", early " + early.get() + ", metres " + metres.get() + ", faults " + faults.get()));
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        controller.setDaemon(true);
        Thread[] gangs = new Thread[g];
        for (int i = 0; i < g; i++) {
            long v = value[i];
            boolean last = i == g - 1;
            gangs[i] = new Thread(() -> {
                try {
                    block.gang(reported::incrementAndGet, () -> {
                        if (!cutDone.get()) early.incrementAndGet();
                        else if (last) {
                            try {
                                settle(controller);
                            } catch (InterruptedException e) {
                                Thread.currentThread().interrupt();
                            }
                        }
                        if (v >= 0) metres.addAndGet(v);
                        else faults.incrementAndGet();
                        done.incrementAndGet();
                        if (v < 0) throw new IllegalStateException("fault");
                    });
                } catch (IllegalStateException e) {
                    // the gang's own fault, reported to the caller
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            });
            gangs[i].setDaemon(true);
        }
        for (int i = 0; i < g - 1; i++) {
            gangs[i].start();
            settle(gangs[i]);
        }
        controller.start();
        settle(controller);
        gangs[g - 1].start();
        long end = System.currentTimeMillis() + 1500;
        List<Thread> threads = new ArrayList<>(Arrays.asList(gangs));
        threads.add(controller);
        for (Thread th : threads) {
            th.join(Math.max(1, end - System.currentTimeMillis()));
            if (th.isAlive()) {
                synchronized (Main.class) {
                    System.out.print(out);
                }
                System.out.println("STUCK");
                System.out.flush();
                Runtime.getRuntime().halt(0);
            }
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long[] value = new long[in.nextInt()];
            for (int i = 0; i < value.length; i++) value[i] = in.nextLong();
            night(value);
        }
        System.out.print(out);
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
