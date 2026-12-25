import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (b = (b % MOD + MOD) % MOD; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // weights[i] = {p, q, u, v} of cup i, for i = 1..n-1. Return the expected time modulo MOD.
    static long expectedSeconds(int n, int s, int[][] weights) {
        // time(i) = a x + b y + c z + e, with x, y, z the times of the cups 1, 2 and n-1
        long[] inverse = new long[101];
        for (int w = 1; w <= 100; w++) inverse[w] = power(w, MOD - 2);
        long[][] form = new long[n + 3][4];  // form[i + 1] belongs to cup i
        form[0][2] = 1;
        form[2][0] = 1;
        form[3][1] = 1;
        for (int i = 1; i < n; i++) {
            long p = weights[i][0], q = weights[i][1], u = weights[i][2];
            int v = weights[i][3];
            long total = p + q + u + v;
            for (int j = 0; j < 4; j++) {
                long sum = total * form[i + 1][j] - p * form[i - 1][j] - q * form[i][j] - u * form[i + 2][j];
                if (j == 3) sum -= total;
                sum %= MOD;
                if (sum < 0) sum += MOD;
                form[i + 3][j] = sum * inverse[v] % MOD;  // viz: cup
            }
        }
        // cup n-1 is z, cup n is cup 0, cup n+1 is cup 1
        long[][] rows = {form[n].clone(), form[n + 1].clone(), form[n + 2].clone()};
        rows[0][2] = (rows[0][2] + MOD - 1) % MOD;
        rows[2][0] = (rows[2][0] + MOD - 1) % MOD;
        for (int col = 0; col < 3; col++) {
            int at = col;
            while (at < 2 && rows[at][col] == 0) at++;
            long[] t = rows[at];
            rows[at] = rows[col];
            rows[col] = t;
            long w = power(rows[col][col], MOD - 2);
            for (int j = 0; j < 4; j++) rows[col][j] = rows[col][j] * w % MOD;
            for (int r = 0; r < 3; r++) {
                if (r == col) continue;
                long f = MOD - rows[r][col];
                for (int j = 0; j < 4; j++) rows[r][j] = (rows[r][j] + f * rows[col][j]) % MOD;
            }
        }
        long answer = form[s + 1][3];
        for (int j = 0; j < 3; j++) answer = (answer + form[s + 1][j] * (MOD - rows[j][3])) % MOD;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[][] weights = new int[n][4];
        for (int i = 1; i < n; i++) for (int j = 0; j < 4; j++) weights[i][j] = in.nextInt();
        System.out.println(expectedSeconds(n, s, weights));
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
