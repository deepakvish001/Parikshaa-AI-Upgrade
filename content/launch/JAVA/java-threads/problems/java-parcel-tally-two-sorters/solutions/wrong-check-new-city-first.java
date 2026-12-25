import java.io.*;
import java.util.*;
import java.util.concurrent.*;

public class Main {
    static void addParcel(ConcurrentHashMap<String, Integer> counts, String city, int weight) {
        if (!counts.containsKey(city)) counts.put(city, weight);
        else counts.merge(city, weight, Integer::sum);
    }

    // A map whose readers wait a moment for each other, once per sorter and pair.
    static class SlowMap extends ConcurrentHashMap<String, Integer> {
        volatile CyclicBarrier meet;
        volatile boolean alone = false;
        final ThreadLocal<Boolean> met = ThreadLocal.withInitial(() -> false);

        void pause() {
            CyclicBarrier b = meet;
            if (b == null || alone || met.get()) return;
            met.set(true);
            try {
                b.await(700, TimeUnit.MILLISECONDS);
            } catch (Exception e) {
                alone = true;
            }
        }

        @Override
        public Integer get(Object key) {
            Integer v = super.get(key);
            pause();
            return v;
        }

        @Override
        public Integer getOrDefault(Object key, Integer d) {
            Integer v = super.getOrDefault(key, d);
            pause();
            return v;
        }

        @Override
        public boolean containsKey(Object key) {
            boolean v = super.containsKey(key);
            pause();
            return v;
        }
    }

    static Thread sorter(SlowMap map, String city, int weight) {
        Thread t = new Thread(() -> addParcel(map, city, weight));
        t.setDaemon(true);
        return t;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        SlowMap map = new SlowMap();
        TreeSet<String> cities = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split(" ");
            map.meet = new CyclicBarrier(2);
            Thread a = sorter(map, p[0], Integer.parseInt(p[1]));
            Thread b = sorter(map, p[2], Integer.parseInt(p[3]));
            a.start();
            b.start();
            a.join(3000);
            b.join(3000);
            if (a.isAlive() || b.isAlive()) {
                System.out.println("a sorter is stuck");
                System.exit(0);
            }
            map.meet = null;
            cities.add(p[0]);
            cities.add(p[2]);
            out.append(map.get(p[0])).append(' ').append(map.get(p[2])).append('\n');
        }
        for (String c : cities) out.append(c).append(' ').append(map.get(c)).append('\n');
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
