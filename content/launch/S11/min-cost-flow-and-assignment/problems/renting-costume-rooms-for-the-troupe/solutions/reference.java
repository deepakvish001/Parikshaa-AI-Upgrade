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

    static long cheapestRooms(int n, int m, int[] f, int[] cap, int[][] d) {
        long best = -1;
        for (int mask = 1; mask < (1 << m); mask++) {
            long rent = 0;
            int[] places = new int[6 * m];
            int s = 0;
            for (int j = 0; j < m; j++)
                if ((mask >> j & 1) == 1) {
                    rent += f[j];
                    for (int k = 0; k < cap[j]; k++) places[s++] = j;
                }
            if (s < n) continue;
            int[][] a = new int[n][s];
            for (int i = 0; i < n; i++)
                for (int k = 0; k < s; k++) a[i][k] = d[i][places[k]];
            long[] u = new long[n + 1], v = new long[s + 1];
            int[] p = new int[s + 1];
            hungarian(n, s, a, u, v, p);
            long total = rent - v[0];  // viz: tried
            if (best < 0 || total < best) best = total;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] f = new int[m], cap = new int[m];
        for (int j = 0; j < m; j++) f[j] = in.nextInt();
        for (int j = 0; j < m; j++) cap[j] = in.nextInt();
        int[][] d = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) d[i][j] = in.nextInt();
        System.out.println(cheapestRooms(n, m, f, cap, d));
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
