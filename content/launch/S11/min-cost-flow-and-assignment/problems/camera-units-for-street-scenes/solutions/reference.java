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

    static long cheapestShoot(int n, int h, int[] s, int[] e, int[] x) {
        int[][] a = new int[n][2 * n];
        for (int j = 0; j < n; j++) {
            Arrays.fill(a[j], h);
            for (int i = 0; i < n; i++) {
                int walk = Math.abs(x[i] - x[j]);
                a[j][i] = e[i] + walk <= s[j] ? walk : 1000000000;
            }
        }
        long[] u = new long[n + 1], v = new long[2 * n + 1];
        int[] p = new int[2 * n + 1];
        hungarian(n, 2 * n, a, u, v, p);
        long total = 0;
        for (int j = 1; j <= 2 * n; j++)
            if (p[j] != 0) total += a[p[j] - 1][j - 1];  // viz: link
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt();
        int[] s = new int[n], e = new int[n], x = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
            x[i] = in.nextInt();
        }
        System.out.println(cheapestShoot(n, h, s, e, x));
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
