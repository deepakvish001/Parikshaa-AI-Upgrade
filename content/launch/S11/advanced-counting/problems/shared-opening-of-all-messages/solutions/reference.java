import java.io.*;
import java.util.*;

public class Main {
    static int totalOpening(int[] c) {
        long mod = 1000000007L;
        int n = 0;
        for (int size : c) n += size;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n], e = mod - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[n] = r;
        for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
        long[] ways = {1};
        for (int size : c) {
            long[] piece = new long[size + 1];
            long[] merged = new long[ways.length + size];
            for (int d = 0; d <= size; d++) piece[d] = inv[d] * inv[size - d] % mod * inv[size - d] % mod;
            for (int used = 0; used < ways.length; used++) {
                for (int d = 0; d <= size; d++) {
                    merged[used + d] = (merged[used + d] + ways[used] * piece[d]) % mod;  // viz: merge
                }
            }
            ways = merged;
        }
        long total = 0;
        for (int length = 1; length <= n; length++) {
            long rest = fact[n - length] * fact[n - length] % mod;
            total = (total + fact[length] * rest % mod * ways[length]) % mod;  // viz: add
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        System.out.println(totalOpening(c));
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
