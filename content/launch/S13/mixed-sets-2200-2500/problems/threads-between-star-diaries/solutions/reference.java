import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long a, long e) {
        long r = 1;
        for (a %= MOD; e > 0; e >>= 1, a = a * a % MOD) {
            if ((e & 1) == 1) r = r * a % MOD;
        }
        return r;
    }

    // x[i][j]: pages of diary i that show star j.
    static long bindings(int n, int K, int[][] x) {
        long[] pages = new long[K];
        for (int[] row : x) {
            for (int j = 0; j < K; j++) pages[j] += row[j];
        }
        long[][] small = new long[K][K];
        for (int a = 0; a < K; a++) small[a][a] = 1;
        long result = 1;
        for (int i = 0; i + 1 < n; i++) {
            long lines = 0;  // all pairs of equal stars between diary i and any diary, itself too
            for (int j = 0; j < K; j++) lines += x[i][j] * pages[j];
            if (lines == 0) return 0;
            result = result * lines % MOD;  // viz: diary
            long inverse = power(lines, MOD - 2);
            for (int a = 0; a < K; a++) {
                long part = x[i][a] * inverse % MOD;
                for (int b = 0; b < K; b++) small[a][b] = (small[a][b] + (MOD - part) * x[i][b]) % MOD;
            }
        }
        for (int a = 0; a < K; a++) {
            int pivot = a;
            while (pivot < K && small[pivot][a] == 0) pivot++;
            if (pivot == K) return 0;
            if (pivot != a) {
                long[] t = small[a];
                small[a] = small[pivot];
                small[pivot] = t;
                result = (MOD - result) % MOD;
            }
            result = result * small[a][a] % MOD;
            long inverse = power(small[a][a], MOD - 2);
            for (int r = a + 1; r < K; r++) {
                long times = small[r][a] * inverse % MOD;
                for (int b = a; b < K; b++) small[r][b] = (small[r][b] + (MOD - times) * small[a][b]) % MOD;
            }
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt();
        int[][] x = new int[n][K];
        for (int[] row : x) {
            for (int j = 0; j < K; j++) row[j] = in.nextInt();
        }
        System.out.println(bindings(n, K, x));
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
