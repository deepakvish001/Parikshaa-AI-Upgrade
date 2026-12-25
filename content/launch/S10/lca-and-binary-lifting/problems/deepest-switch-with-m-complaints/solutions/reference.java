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

    // need[t] is m and lists[t] the complaint points of day t. Return one point per day.
    static int[] deepestSwitch(int n, int[] parent, int[] need, int[][] lists) {
        levels = 1;
        while ((1 << levels) <= n) levels++;
        up = new int[levels][n + 1];
        depth = new int[n + 1];
        int[] size = new int[n + 1];
        int[] order = new int[n + 1];
        int[] free = new int[n + 1];
        up[0][1] = 1;
        for (int i = 1; i <= n; i++) size[i] = 1;
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            depth[i] = depth[parent[i]] + 1;
        }
        for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
        free[1] = 1;
        for (int i = 2; i <= n; i++) {
            order[i] = free[parent[i]];
            free[parent[i]] += size[i];
            free[i] = order[i] + 1;
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
        int[] answers = new int[lists.length];
        for (int t = 0; t < lists.length; t++) {
            int m = need[t];
            long[] keys = new long[lists[t].length];
            for (int i = 0; i < keys.length; i++) keys[i] = (long) order[lists[t][i]] * 100000 + lists[t][i];
            Arrays.sort(keys);
            int[] line = new int[keys.length];
            for (int i = 0; i < keys.length; i++) line[i] = (int) (keys[i] % 100000);  // viz: sort
            int best = 1;
            for (int i = 0; i + m <= line.length; i++) {
                int top = meet(line[i], line[i + m - 1]);
                if (depth[top] > depth[best] || (depth[top] == depth[best] && top < best)) {
                    best = top;  // viz: better
                }
            }
            answers[t] = best;  // viz: end
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] need = new int[q];
        int[][] lists = new int[q][];
        for (int t = 0; t < q; t++) {
            int k = in.nextInt();
            need[t] = in.nextInt();
            lists[t] = new int[k];
            for (int i = 0; i < k; i++) lists[t][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int point : deepestSwitch(n, parent, need, lists)) out.append(point).append('\n');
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
