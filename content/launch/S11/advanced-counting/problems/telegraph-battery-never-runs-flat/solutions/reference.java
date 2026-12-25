import java.io.*;
import java.util.*;

public class Main {
    static int countDays(long s, long a, long b, long k) {
        long mod = 1000000007L;
        long end = s + a - k * b;
        if (end < 0) return 0;
        int n = (int) (a + b);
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
        long good = fact[n] * inv[(int) a] % mod * inv[(int) b] % mod;
        for (long j = 0; j <= b && end + 1 + j * k <= a; j++) {
            int length = (int) (end + 1 + j * (k + 1));
            long first = (end + 1) * fact[length - 1] % mod * inv[(int) j] % mod * inv[length - (int) j] % mod;
            long rest = fact[n - length] * inv[(int) (b - j)] % mod * inv[(int) (n - length - b + j)] % mod;
            good = (good - first * rest % mod + mod) % mod;  // viz: bad
        }
        return (int) good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long s = in.nextLong();
        long a = in.nextLong();
        long b = in.nextLong();
        long k = in.nextLong();
        System.out.println(countDays(s, a, b, k));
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
