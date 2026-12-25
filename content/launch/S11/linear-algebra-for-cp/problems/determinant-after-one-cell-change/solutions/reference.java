import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // Gauss-Jordan on the first cols columns; returns the signed product of the pivots.
    static long reduceRows(long[][] rows, int cols, List<Integer> pivots) {
        long det = 1;
        int r = 0, height = rows.length;
        for (int c = 0; c < cols; c++) {
            int pick = r;
            while (pick < height && rows[pick][c] == 0) pick++;
            if (pick == height) continue;
            if (pick != r) {
                long[] t = rows[r];
                rows[r] = rows[pick];
                rows[pick] = t;
                det = (MOD - det) % MOD;
            }
            det = det * rows[r][c] % MOD;
            long inv = power(rows[r][c], MOD - 2);
            for (int j = 0; j < rows[r].length; j++) rows[r][j] = rows[r][j] * inv % MOD;
            for (int k = 0; k < height; k++) {
                long f = rows[k][c];
                if (f == 0 || k == r) continue;
                for (int j = c; j < rows[k].length; j++) rows[k][j] = (rows[k][j] + (MOD - f) * rows[r][j]) % MOD;  // viz: clear
            }
            pivots.add(c);
            r++;
        }
        return det;
    }

    static long[] changedDeterminants(int n, long[][] a, int[][] changes) {
        long[][] rows = new long[n][2 * n], cof = new long[n][n];
        for (int i = 0; i < n; i++) {
            System.arraycopy(a[i], 0, rows[i], 0, n);
            rows[i][n + i] = 1;
        }
        List<Integer> pivots = new ArrayList<>();
        long det = reduceRows(rows, n, pivots);
        int rank = pivots.size();
        if (rank == n) {
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) cof[i][j] = det * rows[j][n + i] % MOD;
        } else {
            det = 0;
            if (rank == n - 1) {
                int freeCol = 0;
                while (freeCol < rank && pivots.get(freeCol) == freeCol) freeCol++;
                long[] x = new long[n], y = Arrays.copyOfRange(rows[n - 1], n, 2 * n);
                x[freeCol] = 1;
                for (int k = 0; k < rank; k++) x[pivots.get(k)] = (MOD - rows[k][freeCol]) % MOD;
                int i0 = 0;
                while (y[i0] == 0) i0++;
                long[][] minor = new long[n - 1][n - 1];
                for (int i = 0, mi = 0; i < n; i++) {
                    if (i == i0) continue;
                    for (int j = 0, mj = 0; j < n; j++)
                        if (j != freeCol) minor[mi][mj++] = a[i][j];
                    mi++;
                }
                List<Integer> found = new ArrayList<>();
                long value = reduceRows(minor, n - 1, found);
                if (found.size() < n - 1) value = 0;
                if ((i0 + freeCol) % 2 == 1) value = (MOD - value) % MOD;
                long scale = value * power(y[i0], MOD - 2) % MOD;
                for (int i = 0; i < n; i++)
                    for (int j = 0; j < n; j++) cof[i][j] = scale * y[i] % MOD * x[j] % MOD;
            }
        }
        long[] out = new long[changes.length];
        for (int k = 0; k < changes.length; k++) {
            int i = changes[k][0] - 1, j = changes[k][1] - 1;
            out[k] = (det + (changes[k][2] - a[i][j] + MOD) % MOD * cof[i][j]) % MOD;  // viz: answer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[][] a = new long[n][n];
        for (long[] row : a)
            for (int j = 0; j < n; j++) row[j] = in.nextLong();
        int[][] changes = new int[q][3];
        for (int[] c : changes)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : changedDeterminants(n, a, changes)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
