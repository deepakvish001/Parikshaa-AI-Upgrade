import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long choose(long[] fact, long[] inv, int x, int y) {
        return y >= 0 && y <= x ? fact[x] * inv[y] % M * inv[x - y] % M : 0;
    }

    static long expectedPrize(int k, int[] a) {
        int n = a.length;
        Arrays.sort(a);
        long[] fact = new long[n + 1], inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
        inv[n] = power(fact[n], M - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = choose(fact, inv, n, k), answer = 0;
        for (int below = 1; below < n; below++) {
            int above = n - below;
            long fewBelow = (choose(fact, inv, above, k) + below * choose(fact, inv, above, k - 1)) % M;
            long fewAbove = (choose(fact, inv, below, k) + above * choose(fact, inv, below, k - 1)) % M;
            long good = (total - fewBelow - fewAbove + 2 * M) % M;  // viz: count
            answer = (answer + (a[below] - a[below - 1]) * good) % M;  // viz: add
        }
        return answer * power(total, M - 2) % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(expectedPrize(k, a));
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
