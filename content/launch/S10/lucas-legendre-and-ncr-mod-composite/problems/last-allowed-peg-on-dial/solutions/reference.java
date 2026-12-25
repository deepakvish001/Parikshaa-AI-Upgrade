import java.io.*;
import java.util.*;

public class Main {
    static long p;
    static long[] fact, inv;

    static long[] lastPeg(long n, long K) {
        long top = 1;
        while (top <= n / p) top *= p;
        long k = 0, mark = 1;
        boolean tight = true;
        for (; top > 0; top /= p) {
            int a = (int) (n / top % p), b = (int) (K / top % p);
            int d = tight ? Math.min(a, b) : a;
            if (d < b) tight = false;
            mark = mark * fact[a] % p * inv[d] % p * inv[a - d] % p;
            k += d * top;  // viz: digit
        }
        return new long[] {k, mark};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        p = in.nextLong();
        int m = (int) p;
        fact = new long[m];
        inv = new long[m];
        fact[0] = 1;
        for (int i = 1; i < m; i++) fact[i] = fact[i - 1] * i % p;
        long base = fact[m - 1], result = 1;
        for (long e = p - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * base % p;
            base = base * base % p;
        }
        inv[m - 1] = result;
        for (int i = m - 1; i > 0; i--) inv[i - 1] = inv[i] * i % p;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), K = in.nextLong();
            long[] r = lastPeg(n, K);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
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
