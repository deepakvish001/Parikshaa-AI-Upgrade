import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

public class Main {
    static class BarberShop {
        private final int k;
        private final ArrayDeque<Integer> bench = new ArrayDeque<>();
        private final Set<Integer> finished = new HashSet<>();
        private int chair = -1;
        private boolean closed = false;

        BarberShop(int k) {
            this.k = k;
        }

        synchronized boolean visit(int id) throws InterruptedException {
            if (bench.size() + (chair >= 0 ? 1 : 0) >= k) return false;
            bench.addLast(id);
            notifyAll();
            while (!finished.remove(id)) wait();
            return true;
        }

        synchronized int call() throws InterruptedException {
            while (bench.isEmpty() && !closed) wait();
            if (bench.isEmpty()) return -1;
            chair = bench.pollFirst();
            return chair;
        }

        synchronized void done() {
            finished.add(chair);
            chair = -1;
            notifyAll();
        }

        synchronized void close() {
            closed = true;
            notifyAll();
        }
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void settle(List<Thread> all, BooleanSupplier reached) throws InterruptedException {
        long end = System.nanoTime() + 1_500_000_000L;
        int calm = 0;
        while (calm < 3) {
            boolean ok = reached.getAsBoolean();
            for (Thread t : all) {
                Thread.State s = t.getState();
                if (s == Thread.State.RUNNABLE || s == Thread.State.NEW) ok = false;
            }
            calm = ok ? calm + 1 : 0;
            if (System.nanoTime() > end) stuck();
            Thread.sleep(2);
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int k = in.nextInt();
        int q = in.nextInt();
        BarberShop shop = new BarberShop(k);
        List<Thread> all = new ArrayList<>();
        Map<Integer, Thread> students = new HashMap<>();
        ConcurrentLinkedQueue<int[]> returned = new ConcurrentLinkedQueue<>();
        AtomicInteger inChair = new AtomicInteger(-1);
        AtomicInteger served = new AtomicInteger();
        Semaphore cut = new Semaphore(0);
        Thread barber = new Thread(() -> {
            try {
                while (true) {
                    int id = shop.call();
                    if (id == -1) return;
                    inChair.set(id);
                    cut.acquire();
                    inChair.set(-1);
                    shop.done();
                }
            } catch (InterruptedException x) {
                stuck();
            }
        });
        barber.setDaemon(true);
        barber.start();
        all.add(barber);
        int chair = -1;
        ArrayDeque<Integer> bench = new ArrayDeque<>();
        settle(all, () -> true);
        for (int i = 0; i < q; i++) {
            String e = in.next();
            final List<Thread> gone = new ArrayList<>();
            if (e.equals("C")) {
                int id = in.nextInt();
                Thread t = new Thread(() -> {
                    try {
                        boolean ok = shop.visit(id);
                        if (ok) served.incrementAndGet();
                        returned.add(new int[] {id, ok ? 1 : 0});
                    } catch (InterruptedException x) {
                        stuck();
                    }
                });
                t.setDaemon(true);
                students.put(id, t);
                all.add(t);
                t.start();
                if (chair == -1) chair = id;
                else if (bench.size() < k) bench.add(id);
                else gone.add(t);
            } else {
                if (chair == -1 || inChair.get() != chair) stuck();
                gone.add(students.get(chair));
                chair = bench.isEmpty() ? -1 : bench.poll();
                cut.release();
            }
            final int need = chair;
            settle(all, () -> {
                for (Thread t : gone) if (t.isAlive()) return false;
                return inChair.get() == need;
            });
            List<int[]> back = new ArrayList<>(returned);
            returned.clear();
            back.sort((a, b) -> a[0] - b[0]);
            OUT.append("chair ").append(inChair.get() < 0 ? "-" : String.valueOf(inChair.get()));
            for (int[] b : back) OUT.append(b[1] == 1 ? " done " : " full ").append(b[0]);
            OUT.append('\n');
        }
        shop.close();
        cut.release(1000);
        long end = System.nanoTime() + 1_500_000_000L;
        for (Thread t : all) {
            t.join(Math.max(1, (end - System.nanoTime()) / 1_000_000));
            if (t.isAlive()) stuck();
        }
        OUT.append("served ").append(served.get()).append('\n');
        System.out.print(OUT);
        System.out.flush();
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
