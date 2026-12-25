import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long countSwaps(int n, int L) {
        long[] inverse = new long[n + 1];
        long[] share = new long[n + 1];
        inverse[1] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = MOD - (MOD / i) * inverse[(int) (MOD % i)] % MOD;
        share[0] = 1;
        long running = 0, factorial = 1;
        for (int m = 1; m <= n; m++) {
            if (m >= L) running = (running + share[m - L]) % MOD;
            share[m] = running * inverse[m] % MOD;  // viz: size
            factorial = factorial * m % MOD;
        }
        return share[n] * factorial % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        System.out.println(countSwaps(n, L));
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
