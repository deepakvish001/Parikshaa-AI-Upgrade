import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static long[] fact, inv;

    static long every(long start, long m, int n) {
        long total = 0;
        for (long u = ((start % m) + m) % m; u <= n; u += m) total = (total + inv[(int) u] * inv[n - (int) u]) % M;
        return total * fact[n] % M;
    }

    static long paths(int lo, int hi, int s, int a, int d) {
        int end = s + a - d;
        if (s < lo || s > hi || end < lo || end > hi) return 0;
        long m = hi - lo + 2;
        return (every(a, m, a + d) - every(d - 1 - (s - lo), m, a + d) + M) % M;
    }

    static long countMornings(int c, int s, int a, int d) {
        int n = a + d;
        fact = new long[n + 1];
        inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
        long b = fact[n], r = 1;
        for (long e = M - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) r = r * b % M;
            b = b * b % M;
        }
        inv[n] = r;
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        int[][] walls = {{0, c, 1}, {1, c, -1}, {0, c - 1, -1}, {1, c - 1, 1}};
        long[] got = new long[4];
        long total = 0;
        for (int k = 0; k < 4; k++) {
            got[k] = walls[k][2] * paths(walls[k][0], walls[k][1], s, a, d);  // viz: strip
            total = (total + got[k] + M) % M;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt(), s = in.nextInt(), a = in.nextInt(), d = in.nextInt();
        System.out.println(countMornings(c, s, a, d));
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
