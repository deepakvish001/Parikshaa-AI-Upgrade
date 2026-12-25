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

    static long leastOvertime(int n, int k, int[][] t) {
        TreeSet<Integer> limits = new TreeSet<>();
        limits.add(0);
        for (int[] row : t)
            for (int x : row) limits.add(x);
        long best = 1000000000;
        int[][] a = new int[n][n];
        for (int limit : limits) {
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) a[i][j] = Math.max(0, t[i][j] - limit);
            long[] u = new long[n + 1], v = new long[n + 1];
            int[] p = new int[n + 1];
            hungarian(n, n, a, u, v, p);
            long bill = (long) k * limit - v[0];
            best = Math.min(best, bill);  // viz: cut
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[][] t = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) t[i][j] = in.nextInt();
        System.out.println(leastOvertime(n, k, t));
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
