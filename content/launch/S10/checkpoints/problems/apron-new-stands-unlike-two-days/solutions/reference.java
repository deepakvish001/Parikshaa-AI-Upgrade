import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    // y[i], z[i] are the stands of aircraft i on the last two days. Return the count modulo MOD.
    static long todayPlans(int[] y, int[] z) {
        int n = y.length;
        long[] fact = new long[2 * n + 1], inv = new long[2 * n + 1];
        fact[0] = 1;
        inv[0] = 1;
        inv[1] = 1;
        for (int i = 1; i <= 2 * n; i++) {
            fact[i] = fact[i - 1] * i % MOD;
            if (i > 1) inv[i] = (MOD - (MOD / i) * inv[(int) (MOD % i)] % MOD) % MOD;
        }
        for (int i = 2; i <= 2 * n; i++) inv[i] = inv[i] * inv[i - 1] % MOD;
        int[] byZ = new int[n + 1];
        for (int i = 0; i < n; i++) byZ[z[i]] = i;
        boolean[] seen = new boolean[n];
        long[] ways = new long[n + 1];
        ways[0] = 1;
        int degree = 0;
        for (int first = 0; first < n; first++) {
            int length = 0;
            for (int i = first; !seen[i]; i = byZ[y[i]]) {
                seen[i] = true;
                length++;
            }
            if (length == 0) continue;
            long[] part = new long[length + 1];
            part[0] = 1;
            if (length == 1) part[1] = 1;
            for (int k = 1; k <= length && length > 1; k++) {
                long a = fact[2 * length - k] * inv[k] % MOD * inv[2 * length - 2 * k] % MOD;
                long b = fact[2 * length - k - 1] * inv[k - 1] % MOD * inv[2 * length - 2 * k] % MOD;
                part[k] = (a + b) % MOD;
            }
            long[] merged = new long[n + 1];  // viz: cycle
            for (int k = 0; k <= length; k++)
                for (int j = 0; j <= degree; j++) merged[j + k] = (merged[j + k] + part[k] * ways[j]) % MOD;
            degree += length;
            ways = merged;  // viz: merge
        }
        long total = 0;
        for (int k = 0; k <= n; k++) {
            long term = ways[k] * fact[n - k] % MOD;
            total = (total + (k % 2 == 1 ? MOD - term : term)) % MOD;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] y = new int[n], z = new int[n];
        for (int i = 0; i < n; i++) y[i] = in.nextInt();
        for (int i = 0; i < n; i++) z[i] = in.nextInt();
        System.out.println(todayPlans(y, z));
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
