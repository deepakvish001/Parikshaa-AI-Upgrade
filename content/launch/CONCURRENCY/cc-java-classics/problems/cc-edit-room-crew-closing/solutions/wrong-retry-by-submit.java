import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

public class Main {
    static class CrewPool {
        private static final class Task {
            final Runnable job;
            final boolean second;

            Task(Runnable job, boolean second) {
                this.job = job;
                this.second = second;
            }
        }

        private final ArrayDeque<Task> queue = new ArrayDeque<>();
        private final Thread[] crew;
        private boolean closed;
        private int failures;

        CrewPool(int t) {
            crew = new Thread[t];
            for (int i = 0; i < t; i++) {
                crew[i] = new Thread(this::work);
                crew[i].start();
            }
        }

        synchronized boolean submit(Runnable job) {
            if (closed) return false;
            queue.add(new Task(job, false));
            notify();
            return true;
        }

        synchronized void shutdown() {
            closed = true;
            notifyAll();
        }

        private synchronized Task next() throws InterruptedException {
            while (queue.isEmpty()) {
                if (closed) return null;
                wait();
            }
            return queue.poll();
        }

        private void work() {
            try {
                for (Task task = next(); task != null; task = next()) {
                    try {
                        task.job.run();
                    } catch (RuntimeException e) {
                        again(task);
                    }
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }

        private synchronized void again(Task task) {
            if (task.second) {
                failures++;
            } else if (!closed) {
                queue.add(new Task(task.job, true));
                notify();
            }
        }

        void await() throws InterruptedException {
            for (Thread worker : crew) worker.join();
        }

        synchronized int failed() {
            return failures;
        }
    }

    static void stuck(String why) {
        System.out.println(why);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static boolean hold(CrewPool pool, int t, Set<Thread> seen, CountDownLatch release) throws InterruptedException {
        CountDownLatch started = new CountDownLatch(t);
        for (int i = 0; i < t; i++) {
            pool.submit(() -> {
                seen.add(Thread.currentThread());
                started.countDown();
                try {
                    release.await();
                } catch (InterruptedException e) {
                    throw new IllegalStateException(e);
                }
            });
        }
        return started.await(900, TimeUnit.MILLISECONDS);
    }

    public static void main(String[] args) throws Exception {
        Thread dog = new Thread(() -> {
            try {
                Thread.sleep(2500);
            } catch (InterruptedException e) {
                return;
            }
            stuck("STUCK");
        });
        dog.setDaemon(true);
        dog.start();
        In in = new In();
        int t = in.nextInt(), n = in.nextInt(), k = in.nextInt();
        CrewPool pool = new CrewPool(t);
        Set<Thread> seen = ConcurrentHashMap.newKeySet();
        CountDownLatch release = new CountDownLatch(1);
        if (!hold(pool, t, seen, release)) stuck("too few workers");
        int[] tries = new int[n + 1];
        AtomicLong sum = new AtomicLong();
        AtomicInteger followUps = new AtomicInteger();
        List<Integer> order = Collections.synchronizedList(new ArrayList<>());
        int accepted = 0, refused = 0;
        for (int i = 1; i <= n; i++) {
            if (i == k + 1) pool.shutdown();
            String kind = in.next();
            int value = in.nextInt(), id = i;
            Runnable job = () -> {
                seen.add(Thread.currentThread());
                order.add(id);
                int run;
                synchronized (tries) {
                    run = ++tries[id];
                }
                if (kind.equals("broken") || (kind.equals("flaky") && run == 1)) throw new RuntimeException("render failed");
                if (kind.equals("chain") && pool.submit(() -> { })) followUps.incrementAndGet();
                sum.addAndGet(value);
            };
            if (pool.submit(job)) accepted++;
            else refused++;
        }
        if (k == n) pool.shutdown();
        release.countDown();
        pool.await();
        int alive = 0;
        for (Thread worker : seen) {
            worker.join(200);
            if (worker.isAlive()) alive++;
        }
        System.out.println("accepted " + accepted + " refused " + refused);
        StringBuilder sb = new StringBuilder("tries");
        synchronized (tries) {
            for (int i = 1; i <= n; i++) sb.append(' ').append(tries[i]);
        }
        System.out.println(sb);
        System.out.println("sum " + sum.get());
        System.out.println("failed " + pool.failed());
        System.out.println("follow-ups " + followUps.get());
        System.out.println("threads " + seen.size() + " alive " + alive);
        if (t == 1) {
            StringBuilder o = new StringBuilder("order");
            synchronized (order) {
                for (int id : order) o.append(' ').append(id);
            }
            System.out.println(o);
        }
        CrewPool idle = new CrewPool(t);
        Set<Thread> quiet = ConcurrentHashMap.newKeySet();
        CountDownLatch go = new CountDownLatch(1);
        if (!hold(idle, t, quiet, go)) stuck("too few workers");
        go.countDown();
        int calm = 0;
        for (int poll = 0; poll < 400 && calm < 20; poll++) {
            Thread.sleep(1);
            boolean still = true;
            for (Thread worker : quiet) if (worker.getState() == Thread.State.RUNNABLE) still = false;
            calm = still ? calm + 1 : 0;
        }
        idle.shutdown();
        idle.await();
        System.out.println("idle crew closed");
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
