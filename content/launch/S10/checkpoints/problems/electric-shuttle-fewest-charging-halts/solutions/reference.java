import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and length[i] describe the road above stop i, for i = 2..n.
    static int[] chargeCounts(int n, long r, int[] parent, long[] length, int[][] queries) {
        final int LV = 15;
        int[] depth = new int[n + 1];
        long[] dist = new long[n + 1];
        int[][] up = new int[LV][n + 1];
        int[][] jump = new int[LV][n + 1];
        for (int j = 0; j < LV; j++) {
            Arrays.fill(up[j], 1);
            Arrays.fill(jump[j], 1);
        }
        for (int i = 2; i <= n; i++) {
            depth[i] = depth[parent[i]] + 1;
            dist[i] = dist[parent[i]] + length[i];
            up[0][i] = parent[i];
        }
        for (int j = 1; j < LV; j++)
            for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
        for (int v = 2; v <= n; v++) {
            int u = v;
            for (int j = LV - 1; j >= 0; j--)
                if (dist[v] - dist[up[j][u]] <= r) u = up[j][u];
            jump[0][v] = u;
        }
        for (int j = 1; j < LV; j++)
            for (int i = 1; i <= n; i++) jump[j][i] = jump[j - 1][jump[j - 1][i]];
        int[] answers = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int a = queries[t][0], b = queries[t][1];
            int x = a, y = b;
            if (depth[x] < depth[y]) {
                x = b;
                y = a;
            }
            for (int j = LV - 1; j >= 0; j--)
                if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
            for (int j = LV - 1; j >= 0; j--)
                if (up[j][x] != up[j][y]) {
                    x = up[j][x];
                    y = up[j][y];
                }
            int top = x == y ? x : up[0][x];
            long low = dist[top];
            int drives = 0;
            int[] ends = {a, b};
            for (int k = 0; k < 2; k++)
                for (int j = LV - 1; j >= 0; j--)
                    if (dist[jump[j][ends[k]]] > low) {
                        ends[k] = jump[j][ends[k]];
                        drives += 1 << j;  // viz: climb
                    }
            long rest = dist[ends[0]] + dist[ends[1]] - 2 * low;
            if (rest > 0) drives += rest <= r ? 1 : 2;
            answers[t] = Math.max(0, drives - 1);  // viz: top
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long r = in.nextLong();
        int[] parent = new int[n + 1];
        long[] length = new long[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            length[i] = in.nextLong();
        }
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : chargeCounts(n, r, parent, length, queries)) out.append(x).append('\n');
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
