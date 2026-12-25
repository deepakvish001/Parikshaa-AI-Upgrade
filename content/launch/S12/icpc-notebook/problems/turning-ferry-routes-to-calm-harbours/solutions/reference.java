import java.io.*;
import java.util.*;

public class Main {
    static ArrayList<ArrayList<long[]>> graph;

    static void join(int u, int v, int cap, long cost) {
        long[] go = {v, cap, cost, graph.get(v).size()};
        long[] back = {u, 0, -cost, graph.get(u).size()};
        graph.get(u).add(go);
        graph.get(v).add(back);
    }

    static long cheapest(int size, int source, int sink, int need) {
        long total = 0;
        for (int unit = 0; unit < need; unit++) {
            long[] far = new long[size];
            Arrays.fill(far, Long.MAX_VALUE);
            long[][] via = new long[size][];
            boolean[] waiting = new boolean[size];
            ArrayDeque<Integer> queue = new ArrayDeque<>();
            far[source] = 0;
            queue.add(source);
            while (!queue.isEmpty()) {
                int x = queue.poll();
                waiting[x] = false;
                for (long[] a : graph.get(x)) {
                    int y = (int) a[0];
                    if (a[1] > 0 && far[x] + a[2] < far[y]) {
                        far[y] = far[x] + a[2];
                        via[y] = a;
                        if (!waiting[y]) { waiting[y] = true; queue.add(y); }
                    }
                }
            }
            total += far[sink];
            for (int y = sink; y != source; ) {
                long[] a = via[y];
                long[] back = graph.get(y).get((int) a[3]);
                a[1]--;
                back[1]++;
                y = (int) back[0];
            }
        }
        return total;
    }

    // w[0] is island 1. routes holds {u, v, c}. Return the smallest total.
    static long leastBill(int n, long[] w, int[][] routes) {
        int m = routes.length, source = 0, sink = n + 1;
        int[] out = new int[n + 1], into = new int[n + 1];
        graph = new ArrayList<>();
        for (int i = 0; i < n + 2; i++) graph.add(new ArrayList<>());
        for (int[] r : routes) {
            out[r[0]]++;
            into[r[1]]++;
            join(r[0], r[1], 1, r[2]);
        }
        long shift = 10000000, total = 0;
        for (int i = 1; i <= n; i++) {
            long lean = out[i] - into[i], before = lean + 2 * into[i];
            total += w[i - 1] * before * before;
            for (int t = 1; t <= out[i] + into[i]; t++) {
                long now = before - 2 * t, last = now + 2;
                join(source, i, 1, w[i - 1] * (now * now - last * last) + shift);  // viz: step
            }
            if (into[i] > 0) join(i, sink, into[i], 0);
        }
        return total + cheapest(n + 2, source, sink, m) - shift * m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        int[][] routes = new int[m][3];
        for (int[] r : routes) { r[0] = in.nextInt(); r[1] = in.nextInt(); r[2] = in.nextInt(); }
        System.out.println(leastBill(n, w, routes));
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
