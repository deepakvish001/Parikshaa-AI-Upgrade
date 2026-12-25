import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // Return the sum of i^k over 1 <= i <= n with gcd(i, m) = 1, modulo 998244353.
    static long totalLoudness(long n, long m, int k) {
        int top = k + 1;
        long[] value = new long[top + 1], inverse = new long[top + 1], weight = new long[top + 1], after = new long[top + 2];
        for (int i = 1; i <= top; i++) value[i] = (value[i - 1] + power(i, k)) % MOD;
        long fact = 1;
        for (int i = 2; i <= top; i++) fact = fact * i % MOD;
        inverse[top] = power(fact, MOD - 2);
        for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        for (int i = 0; i <= top; i++) {
            weight[i] = value[i] * inverse[i] % MOD * inverse[top - i] % MOD;
            if ((top - i) % 2 == 1) weight[i] = (MOD - weight[i]) % MOD;
        }
        long[] ds = new long[1024];
        int[] signs = new int[1024];
        ds[0] = 1;
        signs[0] = 1;
        int size = 1;
        long rest = m;
        for (long p = 2; rest > 1; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            while (rest % p == 0) rest /= p;
            for (int i = 0; i < size; i++) {
                ds[size + i] = ds[i] * p;
                signs[size + i] = -signs[i];
            }
            size *= 2;
        }
        long total = 0;
        for (int t = 0; t < size; t++) {
            long x = (n / ds[t]) % MOD;
            after[top + 1] = 1;
            for (int i = top; i >= 0; i--) after[i] = after[i + 1] * ((x - i + MOD) % MOD) % MOD;
            long before = 1, result = 0;
            for (int i = 0; i <= top; i++) {
                result = (result + weight[i] * before % MOD * after[i + 1]) % MOD;
                before = before * ((x - i + MOD) % MOD) % MOD;
            }
            total = (total + signs[t] * power(ds[t], k) * result % MOD + MOD) % MOD;  // viz: term
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long m = in.nextLong();
        int k = in.nextInt();
        System.out.println(totalLoudness(n, m, k));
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
