import java.io.*;
import java.util.*;

public class Main {
    static final int TOP = 1 << 17;
    static int[] tree = new int[2 * TOP];
    static int[] bit;

    static void add(int i, int d) {
        for (; i < bit.length - 1; i += i & -i) bit[i] += d;
    }

    static int latest(int lo, int hi) {
        int best = 0;
        for (lo += TOP, hi += TOP + 1; lo < hi; lo >>= 1, hi >>= 1) {
            if ((lo & 1) == 1) best = Math.max(best, tree[lo++]);
            if ((hi & 1) == 1) best = Math.max(best, tree[--hi]);
        }
        return best;
    }

    // a[0] is the ticket of day 1. queries[i] is {l, r}. Return the answers in order.
    static int[] countBatches(int n, int[] a, int g, int[][] queries) {
        bit = new int[n + 2];
        int[] low = new int[TOP];
        int[] high = new int[TOP];
        int[] answer = new int[queries.length];
        TreeSet<Integer> live = new TreeSet<>();
        int[] head = new int[n + 1];
        int[] next = new int[queries.length];
        Arrays.fill(head, -1);
        for (int i = 0; i < queries.length; i++) {
            next[i] = head[queries[i][1]];
            head[queries[i][1]] = i;
        }
        for (int r = 1; r <= n; r++) {
            int u = a[r - 1];
            Integer v = live.ceiling(u - g);
            while (v != null && v < u) {
                add(low[v], -1);
                add(high[v] + 1, 1);
                live.remove(v);
                v = live.higher(v);
            }
            if (!live.add(u)) {
                add(low[u], -1);
                add(high[u] + 1, 1);
            }
            for (int node = u + TOP; node > 0; node >>= 1) tree[node] = r;
            low[u] = latest(u + 1, Math.min(TOP - 1, u + g)) + 1;
            high[u] = r;
            add(low[u], 1);
            add(r + 1, -1);  // viz: day
            for (int k = head[r]; k >= 0; k = next[k]) {
                int total = 0;
                for (int i = queries[k][0]; i > 0; i &= i - 1) total += bit[i];
                answer[k] = total;  // viz: ask
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), g = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : countBatches(n, a, g, queries)) out.append(x).append('\n');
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
