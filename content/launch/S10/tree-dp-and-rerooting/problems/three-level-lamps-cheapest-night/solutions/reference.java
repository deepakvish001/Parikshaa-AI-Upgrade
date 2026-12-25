import java.io.*;
import java.util.*;

public class Main {
    // level[1..n] and cost[1..n]; road i joins u[i] and v[i]. Return the cost or -1.
    static long cheapestNight(int n, int[] level, int[] cost, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            to[++edges] = v[i];
            next[edges] = head[u[i]];
            head[u[i]] = edges;
            to[++edges] = u[i];
            next[edges] = head[v[i]];
            head[v[i]] = edges;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    order[size++] = to[e];
                }
        }
        long far = 1000000000000000000L;
        // total[x][own][r]: cheapest children of x when x is turned own times and their turns add to r
        long[][][] total = new long[n + 1][3][];
        for (int x = 0; x <= n; x++)
            for (int t = 0; t < 3; t++) total[x][t] = new long[] {0, far, far};
        long[][] best = new long[3][3];
        for (int at = n - 1; at >= 0; at--) {
            int x = order[at];
            for (int own = 0; own < 3; own++)
                for (int up = 0; up < 3; up++) {
                    int need = (6 - level[x] - own - up) % 3;
                    best[own][up] = Math.min(far, own * (long) cost[x] + total[x][own][need]);
                }
            int p = parent[x];  // viz: solve
            if (p == 0) continue;
            for (int t = 0; t < 3; t++) {
                long[] merged = {far, far, far};
                for (int r = 0; r < 3; r++)
                    for (int y = 0; y < 3; y++) merged[(r + y) % 3] = Math.min(merged[(r + y) % 3], total[p][t][r] + best[y][t]);
                total[p][t] = merged;  // viz: join
            }
        }
        long answer = Math.min(best[0][0], Math.min(best[1][0], best[2][0]));
        return answer < far ? answer : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] level = new int[n + 1], cost = new int[n + 1], u = new int[n - 1], v = new int[n - 1];
        for (int i = 1; i <= n; i++) level[i] = in.nextInt();
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(cheapestNight(n, level, cost, u, v));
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
