import java.io.*;
import java.util.*;

public class Main {
    static int[][] up;
    static int[] depth;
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

    // darks[t] and lits[t] are the poles of report t. Return one count per report.
    static int[] suspectLines(int n, int[] parent, int[][] darks, int[][] lits) {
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
        int[] answers = new int[darks.length];
        for (int t = 0; t < darks.length; t++) {
            int top = darks[t][0];
            for (int pole : darks[t]) {
                top = meet(top, pole);  // viz: dark
            }
            int safe = 0;
            for (int pole : lits[t]) {
                safe = Math.max(safe, depth[meet(top, pole)]);  // viz: lit
            }
            answers[t] = depth[top] - safe;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] darks = new int[q][];
        int[][] lits = new int[q][];
        for (int t = 0; t < q; t++) {
            int k = in.nextInt(), m = in.nextInt();
            darks[t] = new int[k];
            lits[t] = new int[m];
            for (int i = 0; i < k; i++) darks[t][i] = in.nextInt();
            for (int i = 0; i < m; i++) lits[t][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int total : suspectLines(n, parent, darks, lits)) out.append(total).append('\n');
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
