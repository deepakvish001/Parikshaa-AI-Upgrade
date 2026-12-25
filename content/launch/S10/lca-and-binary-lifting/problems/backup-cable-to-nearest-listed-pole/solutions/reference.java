import java.io.*;
import java.util.*;

public class Main {
    static final int LOG = 16;
    static int[][] jump;
    static int[] depth, order, s1, s2;
    static long[] d1, d2;

    static int meet(int x, int y) {
        if (depth[x] < depth[y]) {
            int t = x;
            x = y;
            y = t;
        }
        int steps = depth[x] - depth[y];
        for (int k = 0; k < LOG; k++)
            if ((steps >> k & 1) == 1) x = jump[k][x];
        if (x == y) return x;
        for (int k = LOG - 1; k >= 0; k--) {
            if (jump[k][x] != jump[k][y]) {
                x = jump[k][x];
                y = jump[k][y];
            }
        }
        return jump[0][x];
    }

    static void offer(int i, long d, int s) {
        if (s == 0) return;
        if (s == s1[i]) {
            d1[i] = Math.min(d1[i], d);
        } else if (d < d1[i]) {
            d2[i] = d1[i]; s2[i] = s1[i];
            d1[i] = d; s1[i] = s;
        } else if (d < d2[i]) {
            d2[i] = d; s2[i] = s;
        }
    }

    static int[] ranked(int[] nodes) {
        long[] keys = new long[nodes.length];
        for (int i = 0; i < nodes.length; i++) keys[i] = (long) order[nodes[i]] << 32 | nodes[i];
        Arrays.sort(keys);
        int[] sorted = new int[nodes.length];
        int count = 0;
        for (int i = 0; i < keys.length; i++)
            if (i == 0 || keys[i] != keys[i - 1]) sorted[count++] = (int) keys[i];
        return Arrays.copyOf(sorted, count);
    }

    // parent[i], length[i] belong to the line above pole i (i = 2..n). Return one total per list of poles.
    static long[] backupCable(int n, int[] parent, int[] length, int[][] lists) {
        int[] size = new int[n + 1], slot = new int[n + 1], where = new int[n + 1];
        depth = new int[n + 1];
        order = new int[n + 1];
        long[] dist = new long[n + 1];
        jump = new int[LOG][n + 1];
        for (int[] row : jump) Arrays.fill(row, 1);
        Arrays.fill(size, 1);
        Arrays.fill(slot, 1);
        for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            depth[v] = depth[p] + 1;
            dist[v] = dist[p] + length[v];
            order[v] = slot[p];
            slot[p] += size[v];
            slot[v] = order[v] + 1;
            jump[0][v] = p;
        }
        for (int k = 1; k < LOG; k++)
            for (int v = 1; v <= n; v++) jump[k][v] = jump[k - 1][jump[k - 1][v]];
        boolean[] listed = new boolean[n + 1];
        long[] totals = new long[lists.length];
        for (int t = 0; t < lists.length; t++) {
            int[] poles = lists[t];
            int[] first = ranked(poles);
            int k = first.length;
            int[] all = Arrays.copyOf(first, 2 * k - 1);
            for (int i = 0; i + 1 < k; i++) all[k + i] = meet(first[i], first[i + 1]);
            int[] nodes = ranked(all);
            int count = nodes.length;
            for (int v : poles) listed[v] = true;
            int[] up = new int[count];
            d1 = new long[count];
            d2 = new long[count];
            s1 = new int[count];
            s2 = new int[count];
            Arrays.fill(d1, Long.MAX_VALUE / 4);
            Arrays.fill(d2, Long.MAX_VALUE / 4);
            for (int i = 0; i < count; i++) {
                int v = nodes[i];
                where[v] = i;
                if (listed[v]) offer(i, 0, v);
                if (i > 0) up[i] = where[meet(nodes[i - 1], v)];
            }
            for (int i = count - 1; i > 0; i--) {
                int p = up[i];
                long gap = dist[nodes[i]] - dist[nodes[p]];
                offer(p, d1[i] + gap, s1[i]);  // viz: climb
                offer(p, d2[i] + gap, s2[i]);
            }
            for (int i = 1; i < count; i++) {
                int p = up[i];
                long gap = dist[nodes[i]] - dist[nodes[p]];
                offer(i, d1[p] + gap, s1[p]);
                offer(i, d2[p] + gap, s2[p]);
            }
            for (int v : poles) {
                totals[t] += d2[where[v]];
                listed[v] = false;
            }
        }
        return totals;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1], length = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        int[][] lists = new int[m][];
        for (int t = 0; t < m; t++) {
            lists[t] = new int[in.nextInt()];
            for (int i = 0; i < lists[t].length; i++) lists[t][i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long total : backupCable(n, parent, length, lists)) text.append(total).append('\n');
        System.out.print(text);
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
