import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long countQueues(int a, int b, int c, int d) {
        if (c + a - b < 0 || c + a - b > d) return 0;
        int n = a + b;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
        inv[n] = power(fact[n], M - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        int period = d + 2;
        long total = 0;
        for (int j = a % period; j <= n; j += period)
            total = (total + fact[n] * inv[j] % M * inv[n - j]) % M;  // viz: plus
        for (int j = Math.floorMod(b - c - 1, period); j <= n; j += period)
            total = (total - fact[n] * inv[j] % M * inv[n - j] % M + M) % M;  // viz: minus
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        int c = in.nextInt();
        int d = in.nextInt();
        System.out.println(countQueues(a, b, c, d));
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
