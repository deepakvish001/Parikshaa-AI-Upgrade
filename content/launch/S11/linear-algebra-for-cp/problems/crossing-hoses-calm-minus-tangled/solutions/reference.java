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

    static long hoseBalance(int n, String[] can) {
        long[][] a = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) a[i][j] = can[i].charAt(j) - '0';
        long det = 1;
        int sign = 1;
        for (int col = 0; col < n; col++) {
            int pivot = col;
            while (pivot < n && a[pivot][col] == 0) pivot++;
            if (pivot == n) return 0;
            if (pivot != col) {
                long[] t = a[pivot];
                a[pivot] = a[col];
                a[col] = t;
                sign = -sign;
            }
            det = det * a[col][col] % MOD;  // viz: pivot
            long inv = power(a[col][col], MOD - 2);
            for (int r = col + 1; r < n; r++) {
                long f = a[r][col] * inv % MOD;  // viz: row
                if (f == 0) continue;
                for (int c = col; c < n; c++) a[r][c] = (a[r][c] + (MOD - f) * a[col][c]) % MOD;
            }
        }
        return sign < 0 ? (MOD - det) % MOD : det;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] can = new String[n];
        for (int i = 0; i < n; i++) can[i] = in.next();
        System.out.println(hoseBalance(n, can));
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
