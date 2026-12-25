import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

class PowerYard {
    private final Semaphore points;

    PowerYard(int k) {
        points = new Semaphore(k, true);
    }

    void use(int need, Runnable test) throws InterruptedException {
        for (int i = 0; i < need; i++) points.acquire();
        try {
            test.run();
        } finally {
            points.release(need);
        }
    }
}

public class Main {
    static class Loco {
        int id, need;
        Thread thread;
        volatile boolean inside, trip, caught;
        final CountDownLatch end = new CountDownLatch(1);
    }

    static final StringBuilder out = new StringBuilder();

    static void stuck() {
        System.out.print(out);
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static boolean parked(Thread t) throws InterruptedException {
        int calm = 0;
        for (int i = 0; i < 40 && calm < 4; i++) {
            Thread.State s = t.getState();
            calm = s == Thread.State.RUNNABLE ? 0 : calm + 1;
            Thread.sleep(1);
        }
        return calm >= 4;
    }

    static void await(Loco a, boolean expected) throws InterruptedException {
        long end = System.currentTimeMillis() + 1500;
        while (!a.inside) {
            if (!expected && parked(a.thread) && !a.inside) return;
            if (System.currentTimeMillis() > end) stuck();
            Thread.sleep(1);
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        PowerYard yard = new PowerYard(k);
        Map<Integer, Loco> all = new HashMap<>();
        TreeSet<Integer> expected = new TreeSet<>();
        ArrayDeque<Loco> queue = new ArrayDeque<>();
        int free = k;
        for (int i = 0; i < q; i++) {
            String op = in.next();
            int id = in.nextInt();
            String prefix = "";
            Loco fresh = null;
            if (op.equals("in")) {
                Loco a = new Loco();
                a.id = id;
                a.need = in.nextInt();
                a.thread = new Thread(() -> {
                    try {
                        yard.use(a.need, () -> {
                            a.inside = true;
                            try {
                                a.end.await();
                            } catch (InterruptedException e) {
                                Thread.currentThread().interrupt();
                            }
                            if (a.trip) throw new IllegalStateException("trip");
                        });
                    } catch (IllegalStateException e) {
                        a.caught = true;
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                });
                a.thread.setDaemon(true);
                all.put(id, a);
                queue.add(a);
                fresh = a;
            } else {
                Loco a = all.get(id);
                a.trip = op.equals("trip");
                a.end.countDown();
                a.thread.join(1500);
                if (a.thread.isAlive()) stuck();
                if (a.trip) prefix = a.caught ? "fault caught, " : "fault lost, ";
                expected.remove(id);
                free += a.need;
            }
            List<Loco> admitted = new ArrayList<>();
            while (!queue.isEmpty() && queue.peek().need <= free) {
                Loco a = queue.poll();
                free -= a.need;
                expected.add(a.id);
                admitted.add(a);
            }
            if (fresh != null) {
                fresh.thread.start();
                await(fresh, admitted.contains(fresh));
            }
            for (Loco a : admitted) await(a, true);
            StringBuilder line = new StringBuilder(prefix).append("testing:");
            int shown = 0;
            for (Loco a : new TreeMap<>(all).values()) {
                if (a.inside && a.end.getCount() > 0) {
                    line.append(' ').append(a.id);
                    shown++;
                }
            }
            if (shown == 0) line.append(" -");
            out.append(line).append('\n');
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
