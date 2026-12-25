import java.io.*;
import java.util.*;

public class Main {
    static final long INF = 1000000000000000L;

    // four numbers for a part v: at 4 * v + 2 * a + b, a: the gap before it is taken, b: its last gap is taken
    static void glue(long[] tree, int v) {
        int left = 8 * v, right = 8 * v + 4;
        for (int a = 0; a < 2; a++) {
            for (int b = 0; b < 2; b++) {
                long closed = tree[left + 2 * a] + tree[right + b], taken = tree[left + 2 * a + 1] + tree[right + 2 + b];
                tree[4 * v + 2 * a + b] = Math.min(INF, Math.min(closed, taken));
            }
        }
    }

    // depth[1..n]; change j names x[j] and y[j]. Return the answers in order.
    static long[] ropeBills(int n, int[] depth, int[] x, int[] y) {
        long[] order = new long[n];
        for (int i = 1; i <= n; i++) order[i - 1] = (long) depth[i] * 100000 + i;
        Arrays.sort(order);
        int half = n / 2, size = 1;
        int[] pair = new int[n + 1];
        long[] gap = new long[half];
        long base = 0;
        gap[half - 1] = INF;
        for (int i = 0; i < n; i++) {
            pair[(int) (order[i] % 100000)] = i / 2;
            if (i % 2 == 1) base += order[i] / 100000;
            if (i % 2 == 1 && i + 1 < n) gap[i / 2] = order[i + 1] / 100000 - order[i] / 100000;
        }
        while (size < half) size *= 2;
        long[] tree = new long[8 * size];
        for (int t = 0; t < size; t++) {
            int at = 4 * (size + t);
            tree[at + 1] = t < half ? gap[t] : INF;
            tree[at + 2] = t < half ? 0 : INF;
            tree[at + 3] = t < half ? gap[t] : 0;
        }
        for (int v = size - 1; v >= 1; v--) glue(tree, v);
        boolean[] broken = new boolean[half];
        long[] bills = new long[x.length];
        for (int j = 0; j < x.length; j++) {
            int t = pair[x[j]];
            if (pair[y[j]] == t) {
                broken[t] = !broken[t];
                tree[4 * (size + t)] = broken[t] ? INF : 0;
                for (int v = (size + t) / 2; v >= 1; v /= 2) glue(tree, v);
            }
            bills[j] = tree[4] < INF ? base + tree[4] : -1;  // viz: day
        }
        return bills;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] depth = new int[n + 1], x = new int[q], y = new int[q];
        for (int i = 1; i <= n; i++) depth[i] = in.nextInt();
        for (int j = 0; j < q; j++) {
            x[j] = in.nextInt();
            y[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long bill : ropeBills(n, depth, x, y)) out.append(bill).append('\n');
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
