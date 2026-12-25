import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

public class Main {
    static class StatsCache {
        private final IntToLongFunction slow;
        private final ConcurrentHashMap<Integer, CompletableFuture<Long>> map = new ConcurrentHashMap<>();

        StatsCache(IntToLongFunction slow) {
            this.slow = slow;
        }

        long get(int key) {
            CompletableFuture<Long> mine = new CompletableFuture<>();
            CompletableFuture<Long> earlier = map.get(key);
            if (earlier != null) return earlier.join();
            mine.complete(slow.applyAsLong(key));
            map.put(key, mine);
            return mine.join();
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
        int q = in.nextInt();
        AtomicReference<CountDownLatch> gate = new AtomicReference<>();
        AtomicInteger calls = new AtomicInteger();
        Set<Integer> entered = ConcurrentHashMap.newKeySet();
        StatsCache cache = new StatsCache(key -> {
            CountDownLatch open = gate.get();
            calls.incrementAndGet();
            entered.add(key);
            try {
                open.await();
            } catch (InterruptedException x) {
                stuck();
            }
            return 3L * key + 1;
        });
        Set<Integer> known = new HashSet<>();
        for (int round = 0; round < q; round++) {
            int m = in.nextInt();
            int[] keys = new int[m];
            for (int i = 0; i < m; i++) keys[i] = in.nextInt();
            gate.set(new CountDownLatch(1));
            calls.set(0);
            entered.clear();
            long[] got = new long[m];
            List<Thread> all = new ArrayList<>();
            List<Thread> ready = new ArrayList<>();
            Set<Integer> fresh = new HashSet<>();
            for (int i = 0; i < m; i++) {
                final int j = i;
                Thread t = new Thread(() -> got[j] = cache.get(keys[j]));
                t.setDaemon(true);
                all.add(t);
                if (known.contains(keys[i])) ready.add(t);
                else fresh.add(keys[i]);
            }
            for (Thread t : all) t.start();
            settle(all, () -> {
                for (Thread t : ready) if (t.isAlive()) return false;
                return entered.containsAll(fresh);
            });
            gate.get().countDown();
            for (Thread t : all) {
                t.join(1500);
                if (t.isAlive()) stuck();
            }
            known.addAll(fresh);
            for (long v : got) OUT.append(v).append(' ');
            OUT.append("| ").append(calls.get()).append('\n');
        }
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
