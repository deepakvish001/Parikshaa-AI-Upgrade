import java.io.*;
import java.util.*;

public class Main {
static void hungarian(int n, int m, int[][] a, long[] u, long[] v, int[] p) {
    final long far = (long) 1e18;
    int[] way = new int[m + 1];
    for (int i = 1; i <= n; i++) {
        p[0] = i;
        int j0 = 0;
        long[] low = new long[m + 1];
        Arrays.fill(low, far);
        boolean[] used = new boolean[m + 1];
        do {
            used[j0] = true;
            int i0 = p[j0], j1 = 0;
            long delta = far;
            for (int j = 1; j <= m; j++) {
                if (used[j]) continue;
                long cur = a[i0 - 1][j - 1] - u[i0] - v[j];
                if (cur < low[j]) { low[j] = cur; way[j] = j0; }
                if (low[j] < delta) { delta = low[j]; j1 = j; }
            }
            for (int j = 0; j <= m; j++) {
                if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
                else low[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        while (j0 != 0) {
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        }
    }
}

    static int fittingPairs(int n, int[][] cost) {
        long[] u = new long[n + 1], v = new long[n + 1];
        int[] p = new int[n + 1];
        hungarian(n, n, cost, u, v, p);
        int[] holder = new int[n];
        for (int j = 0; j < n; j++) holder[j] = p[j + 1] - 1;
        boolean[][] reach = new boolean[n][n];
        int[] stack = new int[n];
        for (int start = 0; start < n; start++) {
            reach[start][start] = true;
            int top = 0;
            stack[top++] = start;
            while (top > 0) {
                int i = stack[--top];
                for (int j = 0; j < n; j++) {
                    int k = holder[j];
                    if (cost[i][j] == u[i + 1] + v[j + 1] && !reach[start][k]) {
                        reach[start][k] = true;
                        stack[top++] = k;
                    }
                }
            }
        }
        int total = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (cost[i][j] == u[i + 1] + v[j + 1] && reach[holder[j]][i])
                    total++;  // viz: pair
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] cost = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cost[i][j] = in.nextInt();
        System.out.println(fittingPairs(n, cost));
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
