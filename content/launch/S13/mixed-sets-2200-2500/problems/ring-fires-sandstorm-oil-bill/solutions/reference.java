import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long[] inv, harmonic;

    // fires strictly between the two, on the side with distance d
    static long inside(int n, int d) {
        return ((d - 1) * (inv[d + 1] - 2 * inv[n]) + 2 * (harmonic[n] - harmonic[n - d + 1])) % MOD;
    }

    // a is the oil of the fires around the ring. Return the expected sum modulo MOD.
    static long expectedReport(long[] a) {
        int n = a.length;
        inv = new long[n + 2];
        harmonic = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[(int) (MOD % i)] % MOD;
        for (int i = 1; i <= n; i++) harmonic[i] = (harmonic[i - 1] + inv[i]) % MOD;
        long alone = (1 + 2 * (harmonic[n] - 1) - (n - 1) * inv[n]) % MOD, squares = 0;
        for (long x : a) squares += x * x;
        long answer = alone * (squares % MOD) % MOD;
        for (int d = 1; d < n; d++) {
            long together = (2 * (inv[d + 1] + inv[n - d + 1] - inv[n]) + inside(n, d) + inside(n, n - d)) % MOD;
            long products = 0;
            for (int j = 0; j + d < n; j++) products += a[j] * a[j + d];
            answer = (answer + 2 * together * (products % MOD)) % MOD;  // viz: distance
        }
        return (answer + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(expectedReport(a));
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
