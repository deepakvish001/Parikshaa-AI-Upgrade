import java.io.*;
import java.util.*;

public class Main {
    static long countChoices(int[] p) {
        final long MOD = 1000000007L;
        int n = p.length;
        long[] inverse = new long[n + 1], share = new long[n + 1], b = new long[n + 1];
        long factorial = 1;
        inverse[1] = 1;
        share[1] = 1;
        for (int i = 2; i <= n; i++) {
            factorial = factorial * i % MOD;
            inverse[i] = (MOD - (MOD / i) * inverse[(int) (MOD % i)] % MOD) % MOD;
            share[i] = share[i - 1] * inverse[i] % MOD;
        }
        b[0] = 1;
        for (int k = 1; k <= n; k++) {
            long u = (MOD - p[n - k] % MOD) % MOD;
            long power = 1, part = 0;
            for (int m = 1; m <= k; m++) {
                power = power * u % MOD;
                part = (part + power * share[m] % MOD * b[k - m]) % MOD;  // viz: term
            }
            b[k] = (MOD - part) % MOD;
        }
        return b[n] * factorial % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(countChoices(p));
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
