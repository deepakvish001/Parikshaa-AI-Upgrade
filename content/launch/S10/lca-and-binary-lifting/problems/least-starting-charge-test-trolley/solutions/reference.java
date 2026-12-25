import java.io.*;
import java.util.*;

public class Main {
    static int[][] up;
    static long[][] total, lowest, highest;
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

    static long[] climb(int x, int steps) {
        long sum = 0, low = 0, high = 0;
        for (int k = 0; k < levels; k++)
            if ((steps >> k & 1) == 1) {
                low = Math.min(low, sum + lowest[k][x]);
                high = Math.max(high, sum + highest[k][x]);
                sum += total[k][x];
                x = up[k][x];  // viz: piece
            }
        return new long[] {sum, low, high};
    }

    // change[i] belongs to the line above pole i. Each trip is {u, v}. Return one number per trip.
    static long[] startCharge(int n, int[] parent, int[] change, int[][] trips) {
        levels = 1;
        while ((1 << levels) <= n) levels++;
        up = new int[levels][n + 1];
        total = new long[levels][n + 1];
        lowest = new long[levels][n + 1];
        highest = new long[levels][n + 1];
        depth = new int[n + 1];
        up[0][1] = 1;
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            total[0][i] = change[i];
            lowest[0][i] = Math.min(0, change[i]);
            highest[0][i] = Math.max(0, change[i]);
            depth[i] = depth[parent[i]] + 1;
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) {
                int mid = up[k - 1][i];
                long s = total[k - 1][i];
                up[k][i] = up[k - 1][mid];
                total[k][i] = s + total[k - 1][mid];
                lowest[k][i] = Math.min(lowest[k - 1][i], s + lowest[k - 1][mid]);
                highest[k][i] = Math.max(highest[k - 1][i], s + highest[k - 1][mid]);
            }
        long[] answers = new long[trips.length];
        for (int t = 0; t < trips.length; t++) {
            int u = trips[t][0], v = trips[t][1];
            int top = meet(u, v);
            long[] first = climb(u, depth[u] - depth[top]);
            long[] second = climb(v, depth[v] - depth[top]);
            long worst = Math.min(first[1], first[0] + second[0] - second[2]);
            answers[t] = -worst;  // viz: join
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        int[] change = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) change[i] = in.nextInt();
        int[][] trips = new int[q][2];
        for (int[] trip : trips) {
            trip[0] = in.nextInt();
            trip[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long need : startCharge(n, parent, change, trips)) out.append(need).append('\n');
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
