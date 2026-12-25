import java.io.*;
import java.util.*;

public class Main {
    // events[j] = {1, i, x, 0} or {2, l, r, s}
    static List<Long> batteryLevels(long[] v, long cap, long[][] events) {
        int size = 1;
        while (size < v.length) size *= 2;
        long[][] tree = new long[2 * size][];
        for (int node = size; node < 2 * size; node++) tree[node] = new long[] {node - size < v.length ? v[node - size] : 0, 0, cap};
        for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
        List<Long> levels = new ArrayList<>();
        for (long[] e : events) {
            if (e[0] == 1) {
                int node = size + (int) e[1] - 1;
                tree[node] = new long[] {e[2], 0, cap};  // viz: change
                for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
            } else {
                long[] first = {0, 0, cap}, last = {0, 0, cap};
                for (int left = size + (int) e[1] - 1, right = size + (int) e[2]; left < right; left /= 2, right /= 2) {
                    if ((left & 1) == 1) first = join(first, tree[left++]);
                    if ((right & 1) == 1) last = join(tree[--right], last);
                }
                long[] all = join(first, last);
                levels.add(Math.min(all[2], Math.max(all[1], e[3] + all[0])));  // viz: ride
            }
        }
        return levels;
    }
    static long[] join(long[] a, long[] b) {
        return new long[] {a[0] + b[0], Math.min(b[2], Math.max(b[1], a[1] + b[0])),
            Math.min(b[2], Math.max(b[1], a[2] + b[0]))};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long cap = in.nextLong();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        long[][] events = new long[q][4];
        for (long[] e : events) {
            for (int j = 0; j < 3; j++) e[j] = in.nextLong();
            if (e[0] == 2) e[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long level : batteryLevels(v, cap, events)) out.append(level).append('\n');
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
