import java.io.*;
import java.util.*;

public class Main {
    static int[][] up;
    static int[] depth;
    static int levels;

    static int distBetween(int a, int b) {
        int total = depth[a] + depth[b];
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        int d = depth[a] - depth[b];
        for (int k = 0; k < levels; k++)
            if ((d >> k & 1) == 1) a = up[k][a];
        if (a != b) {
            for (int k = levels - 1; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    a = up[k][a];
                    b = up[k][b];
                }
            a = up[0][a];
        }
        return total - 2 * depth[a];
    }

    // lists[t] holds the poles of list t. Return one boolean per list.
    static boolean[] onOneRoute(int n, int[] parent, int[][] lists) {
        levels = 1;
        while ((1 << levels) <= n) levels++;
        up = new int[levels][n + 1];
        depth = new int[n + 1];
        up[0][1] = 1;
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            depth[i] = depth[parent[i]] + 1;
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
        boolean[] answers = new boolean[lists.length];
        for (int t = 0; t < lists.length; t++) {
            int[] poles = lists[t];
            int a = poles[0];
            for (int x : poles)
                if (depth[x] > depth[a]) a = x;
            int b = a, length = 0;
            for (int x : poles) {
                int away = distBetween(a, x);
                if (away > length) {
                    length = away;
                    b = x;
                }
            }
            boolean good = true;
            for (int x : poles) {
                if (distBetween(a, x) + distBetween(x, b) != length) good = false;  // viz: check
            }
            answers[t] = good;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] lists = new int[q][];
        for (int t = 0; t < q; t++) {
            lists[t] = new int[in.nextInt()];
            for (int i = 0; i < lists[t].length; i++) lists[t][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (boolean good : onOneRoute(n, parent, lists)) out.append(good ? "YES" : "NO").append('\n');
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
