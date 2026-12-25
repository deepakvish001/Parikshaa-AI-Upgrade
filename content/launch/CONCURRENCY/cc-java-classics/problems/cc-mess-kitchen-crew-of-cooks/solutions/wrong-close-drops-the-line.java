import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

public class Main {
    static class KitchenCrew {
        private final ArrayDeque<Runnable> line = new ArrayDeque<>();
        private final List<Thread> cooks = new ArrayList<>();
        private boolean closed = false;

        KitchenCrew(int w) {
            for (int i = 0; i < w; i++) {
                Thread cook = new Thread(this::work);
                cooks.add(cook);
                cook.start();
            }
        }

        synchronized void submit(Runnable job) {
            line.addLast(job);
            notifyAll();
        }

        private synchronized Runnable take() throws InterruptedException {
            while (line.isEmpty() && !closed) wait();
            return closed ? null : line.pollFirst();
        }

        private void work() {
            try {
                Runnable job;
                while ((job = take()) != null) {
                    try {
                        job.run();
                    } catch (RuntimeException burnt) {
                        // the cook carries on
                    }
                }
            } catch (InterruptedException x) {
                Thread.currentThread().interrupt();
            }
        }

        void close() throws InterruptedException {
            synchronized (this) {
                closed = true;
                notifyAll();
            }
            for (Thread cook : cooks) cook.join();
        }
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int w = in.nextInt();
        int n = in.nextInt();
        int[] plates = new int[n];
        for (int i = 0; i < n; i++) plates[i] = in.nextInt();
        int parties = Math.min(w, n);
        CountDownLatch met = new CountDownLatch(parties);
        CountDownLatch gate = new CountDownLatch(1);
        CyclicBarrier later = new CyclicBarrier(w);
        AtomicBoolean together = new AtomicBoolean(true);
        Set<Thread> seen = ConcurrentHashMap.newKeySet();
        List<Integer> order = Collections.synchronizedList(new ArrayList<>());
        String[] result = new String[n];
        Arrays.fill(result, "-");
        AtomicInteger total = new AtomicInteger();
        KitchenCrew crew = new KitchenCrew(w);
        Thread manager = new Thread(() -> {
            for (int i = 0; i < n; i++) {
                final int j = i;
                crew.submit(() -> {
                    seen.add(Thread.currentThread());
                    order.add(j);
                    try {
                        if (j < parties) {
                            met.countDown();
                            gate.await();
                        } else if (n >= 2 * w && j >= n - w) {
                            later.await(1200, TimeUnit.MILLISECONDS);
                        }
                    } catch (Exception x) {
                        together.set(false);
                    }
                    if (plates[j] == 0) {
                        result[j] = "burnt";
                        throw new IllegalStateException("burnt");
                    }
                    total.addAndGet(plates[j]);
                    result[j] = String.valueOf(plates[j]);
                });
            }
        });
        manager.setDaemon(true);
        manager.start();
        if (!met.await(1500, TimeUnit.MILLISECONDS)) stuck();
        manager.join(1500);
        if (manager.isAlive()) stuck();
        Thread closer = new Thread(() -> {
            try {
                crew.close();
            } catch (InterruptedException x) {
                stuck();
            }
        });
        closer.setDaemon(true);
        closer.start();
        closer.join(150);
        if (!closer.isAlive()) {
            OUT.append("closed too soon\n");
            System.out.print(OUT);
            System.out.flush();
            Runtime.getRuntime().halt(0);
        }
        gate.countDown();
        closer.join(3000);
        if (closer.isAlive()) stuck();
        for (Thread cook : seen) {
            cook.join(500);
            if (cook.isAlive()) stuck();
        }
        boolean kept = true;
        synchronized (order) {
            for (int i = 1; w == 1 && i < order.size(); i++) if (order.get(i) < order.get(i - 1)) kept = false;
        }
        OUT.append("cooks ").append(seen.size()).append('\n');
        OUT.append("plates ").append(String.join(" ", result)).append('\n');
        OUT.append("total ").append(total.get()).append('\n');
        OUT.append("together ").append(together.get() ? "yes" : "no").append('\n');
        OUT.append("order ").append(kept ? "kept" : "broken").append('\n');
        System.out.print(OUT);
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
