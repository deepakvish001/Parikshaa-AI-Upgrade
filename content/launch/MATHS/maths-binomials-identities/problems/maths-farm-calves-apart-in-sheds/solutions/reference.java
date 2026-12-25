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

    static long countSheds(int n, int k, int d) {
        if (k > n) return 0;
        if (n < d) return k == n ? 1 : 0;
        int size = n - d + 1, groups = k - d + 1;
        if (groups <= 0) return 0;
        long[] fact = new long[groups + 1];
        long[] inv = new long[groups + 1];
        fact[0] = 1;
        for (int i = 1; i <= groups; i++) fact[i] = fact[i - 1] * i % M;
        inv[groups] = power(fact[groups], M - 2);
        for (int i = groups; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = 0;
        for (int i = 0; i <= groups; i++) {
            long term = inv[i] * inv[groups - i] % M * power(groups - i, size) % M;  // viz: term
            total = (i % 2 == 1 ? total - term + M : total + term) % M;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int d = in.nextInt();
        System.out.println(countSheds(n, k, d));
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
