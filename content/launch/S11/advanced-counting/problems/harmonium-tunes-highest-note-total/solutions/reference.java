import java.io.*;
import java.util.*;

public class Main {
    static int peakTotal(int a, int b) {
        long mod = 1000000007L;
        int n = a + b;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) {
            fact[i] = fact[i - 1] * i % mod;  // viz: fact
        }
        long base = fact[n], e = mod - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[n] = r;
        for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
        long total = 0;
        for (int h = 1; h <= a; h++) {
            int ups = Math.max(a, b + h);
            total = (total + fact[n] * inv[ups] % mod * inv[n - ups]) % mod;  // viz: level
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(peakTotal(a, b));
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
