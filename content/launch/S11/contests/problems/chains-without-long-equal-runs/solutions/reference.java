import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static long powerOf(long base, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) r = r * base % MOD;
        return r;
    }
    static void ntt(long[] p, boolean back) {
        int n = p.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) { long t = p[i]; p[i] = p[j]; p[j] = t; }
        }
        for (int len = 2; len <= n; len <<= 1) {
            long root = powerOf(3, (MOD - 1) / len);
            if (back) root = powerOf(root, MOD - 2);
            long[] w = new long[len / 2];
            w[0] = 1;
            for (int i = 1; i < len / 2; i++) w[i] = w[i - 1] * root % MOD;
            for (int i = 0; i < n; i += len)
                for (int j = 0; j < len / 2; j++) {
                    long u = p[i + j], v = p[i + j + len / 2] * w[j] % MOD;
                    p[i + j] = (u + v) % MOD;
                    p[i + j + len / 2] = (u - v + MOD) % MOD;
                }
        }
        if (back) {
            long inv = powerOf(n, MOD - 2);
            for (int i = 0; i < n; i++) p[i] = p[i] * inv % MOD;
        }
    }
    // Return the number of chains of this length that are not weak, mod 998244353.
    static long countChains(int length, int c, int[] a) {
        int size = length + 1;
        long[] f = new long[size];
        f[0] = 1;
        for (int x : a) {
            long step = (long) x * (c + 1);
            for (long j = x; j < size; j += step) f[(int) j] -= 1;  // viz: plus
            for (long j = step; j < size; j += step) f[(int) j] += 1;  // viz: minus
        }
        for (int i = 0; i < size; i++) f[i] = ((f[i] % MOD) + MOD) % MOD;
        long[] inverse = {1};
        int have = 1;
        while (have < size) {
            have *= 2;  // viz: double
            long[] p = new long[2 * have], q = new long[2 * have];
            System.arraycopy(f, 0, p, 0, Math.min(have, size));
            System.arraycopy(inverse, 0, q, 0, inverse.length);
            ntt(p, false);
            ntt(q, false);
            for (int i = 0; i < 2 * have; i++) p[i] = q[i] * ((2 - p[i] * q[i] % MOD + MOD) % MOD) % MOD;
            ntt(p, true);
            inverse = Arrays.copyOf(p, have);
        }
        return inverse[length];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int length = in.nextInt();
        int c = in.nextInt();
        int d = in.nextInt();
        int[] a = new int[d];
        for (int i = 0; i < d; i++) a[i] = in.nextInt();
        System.out.println(countChains(length, c, a));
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
