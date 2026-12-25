import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long base, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return r;
    }

    // a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
    static long expectedPulls(int n, int[] a) {
        long hundredth = power(100, MOD - 2);
        long alive = 1, total = 0;
        for (int i = 0; i < n - 1; i++) {
            total = (total + alive) % MOD;  // viz: pull
            alive = alive * (100 - a[i]) % MOD * hundredth % MOD;
        }
        long tail = 100 * power(a[n - 1], MOD - 2) % MOD;
        return (total + alive * tail) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(expectedPulls(n, a));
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
