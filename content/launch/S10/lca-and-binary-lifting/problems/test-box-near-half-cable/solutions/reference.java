import java.io.*;
import java.util.*;

public class Main {
    static int[][] up;
    static int[] depth;
    static long[] dist;
    static int levels;

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        int d = depth[a] - depth[b];
        for (int k = 0; k < levels; k++)
            if ((d >> k & 1) == 1) a = up[k][a];
        if (a == b) return a;
        for (int k = levels - 1; k >= 0; k--)
            if (up[k][a] != up[k][b]) {
                a = up[k][a];
                b = up[k][b];
            }
        return up[0][a];
    }

    // parent[i] and length[i] describe the cable above pole i. Return one pole per query {u, v}.
    static int[] testPoles(int n, int[] parent, int[] length, int[][] queries) {
        levels = 1;
        while ((1 << levels) <= n) levels++;
        up = new int[levels][n + 1];
        depth = new int[n + 1];
        dist = new long[n + 1];
        up[0][1] = 1;
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            depth[i] = depth[parent[i]] + 1;
            dist[i] = dist[parent[i]] + length[i];
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
        int[] answers = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int u = queries[t][0], v = queries[t][1];
            int top = meet(u, v);
            long total = dist[u] + dist[v] - 2 * dist[top];
            boolean fromU = 2 * (dist[u] - dist[top]) >= total;
            int start = fromU ? u : v;
            int x = start;
            for (int k = levels - 1; k >= 0; k--) {
                int y = up[k][x];
                if (2 * (dist[start] - dist[y]) <= total) x = y;  // viz: jump
            }
            int above = up[0][x];
            long here = total - 2 * (dist[start] - dist[x]);
            long nextGap = 2 * (dist[start] - dist[above]) - total;
            if (above != x && (nextGap < here || (nextGap == here && !fromU))) x = above;
            answers[t] = x;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        int[] length = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            query[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int pole : testPoles(n, parent, length, queries)) out.append(pole).append('\n');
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
