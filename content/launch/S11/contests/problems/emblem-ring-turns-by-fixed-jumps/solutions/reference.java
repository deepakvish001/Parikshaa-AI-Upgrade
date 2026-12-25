import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        b %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long distinctBadges(long n, long s, long k) {
        long g = gcdOf(n, s), len = n / g;
        java.util.ArrayList<long[]> divs = new java.util.ArrayList<>();
        divs.add(new long[] {1, 1});
        long rest = len;
        for (long p = 2; rest > 1; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            int old = divs.size();
            long pw = 1;
            while (rest % p == 0) {
                rest /= p;
                pw *= p;
                for (int i = 0; i < old; i++) divs.add(new long[] {divs.get(i)[0] * pw, divs.get(i)[1] * (pw / p) * (p - 1)});
            }
        }
        long total = 0;
        for (long[] d : divs) {
            total = (total + d[1] % MOD * power(k, g * (len / d[0]))) % MOD;  // viz: add
        }
        return total * power(len, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong(), s = in.nextLong(), k = in.nextLong();
            System.out.println(distinctBadges(n, s, k));
        }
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
