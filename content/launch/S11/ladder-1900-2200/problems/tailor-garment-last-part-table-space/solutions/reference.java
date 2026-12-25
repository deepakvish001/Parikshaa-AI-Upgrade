import java.io.*;
import java.util.*;

public class Main {
    static class Side {
        final long gap, peak, keep;
        final int from;
        Side(long gap, long peak, long keep, int from) {
            this.gap = gap;
            this.peak = peak;
            this.keep = keep;
            this.from = from;
        }
    }
    // Return {size, part}.
    static long[] bestLastPart(int n, int[] w, int[] g, int[][] edges) {
        List<List<Integer>> near = new ArrayList<>();
        List<List<Side>> in = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            near.add(new ArrayList<>());
            in.add(new ArrayList<>());
        }
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int tail = 1;
        for (int i = 0; i < tail; i++) {
            int v = order[i];
            for (int u : near.get(v))
                if (u != parent[v]) {
                    parent[u] = v;
                    order[tail++] = u;
                }
        }
        Comparator<Side> byGap = (x, y) -> Long.compare(x.gap, y.gap);
        for (int i = n - 1; i > 0; i--) {
            int v = order[i];
            in.get(v).sort(byGap);
            long held = 0, top = 0;
            for (Side s : in.get(v)) {
                top = Math.max(top, held + s.peak);
                held += s.keep;
            }
            top = Math.max(top, held + w[v - 1]);
            in.get(parent[v]).add(new Side(g[v - 1] - top, top, g[v - 1], v));
        }
        long best = Long.MAX_VALUE;
        int part = 0;
        for (int v : order) {
            List<Side> items = in.get(v);
            items.sort(byGap);
            int k = items.size();
            long[] before = new long[k + 1], after = new long[k + 1], starts = new long[k];
            long held = 0;
            for (int i = 0; i < k; i++) {
                starts[i] = held + items.get(i).peak;
                before[i + 1] = Math.max(before[i], starts[i]);
                held += items.get(i).keep;
            }
            for (int i = k - 1; i >= 0; i--) after[i] = Math.max(after[i + 1], starts[i]);
            long whole = Math.max(before[k], held + w[v - 1]);
            if (whole < best || (whole == best && v < part)) {
                best = whole;
                part = v;
            }
            for (int i = 0; i < k; i++) {  // viz: root
                Side s = items.get(i);
                if (s.from == parent[v]) continue;
                long value = Math.max(Math.max(before[i], after[i + 1] - s.keep), held - s.keep + w[v - 1]);
                in.get(s.from).add(new Side(g[v - 1] - value, value, g[v - 1], v));
            }
        }
        return new long[] {best, part};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            g[i] = in.nextInt();
        }
        int[][] edges = new int[n - 1][2];
        for (int i = 0; i < n - 1; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        long[] answer = bestLastPart(n, w, g, edges);
        System.out.println(answer[0] + " " + answer[1]);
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
