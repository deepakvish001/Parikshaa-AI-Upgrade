import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // Lagrange weights of the nodes 0 .. count-1 at the point t
    static long[] weights(int count, long t, long[] inv) {
        long[] after = new long[count + 1], out = new long[count];
        after[count] = 1;
        for (int i = count - 1; i >= 0; i--) after[i] = after[i + 1] * ((t - i + MOD) % MOD) % MOD;
        long before = 1;
        for (int i = 0; i < count; i++) {
            long w = before * after[i + 1] % MOD * inv[i] % MOD * inv[count - 1 - i] % MOD;
            out[i] = ((count - 1 - i) & 1) == 1 ? (MOD - w) % MOD : w;
            before = before * ((t - i + MOD) % MOD) % MOD;
        }
        return out;
    }

    static long dot(long[] a, long[] b) {
        long s = 0;
        for (int i = 0; i < a.length; i++) s = (s + a[i] * b[i]) % MOD;
        return s;
    }

    // Return one score modulo 998244353 for every pair {l, r}.
    static long[] seasonScores(int k, long[] points, long[][] queries) {
        int top = k + 3;
        long[] inv = new long[top], f = new long[top], p = new long[top], q = new long[top];
        long[] res = new long[queries.length];
        long fact = 1;
        inv[0] = 1;
        for (int i = 1; i < top; i++) {
            fact = fact * i % MOD;
            inv[i] = power(fact, MOD - 2);
        }
        for (int i = 1; i <= k + 1; i++) f[i] = points[i - 1];
        f[0] = dot(weights(k + 1, MOD - 1, inv), points);
        f[k + 2] = dot(weights(k + 1, k + 1, inv), points);
        for (int x = 1; x < top; x++) {
            p[x] = (p[x - 1] + f[x]) % MOD;
            q[x] = (q[x - 1] + x * f[x]) % MOD;
        }
        for (int i = 0; i < queries.length; i++) {
            long l = queries[i][0], r = queries[i][1];
            long[] high = weights(top, r % MOD, inv);
            long[] low = weights(top, (l - 1) % MOD, inv);
            long gain = (dot(high, p) - dot(low, p) + MOD) % MOD;
            long moved = (dot(high, q) - dot(low, q) + MOD) % MOD;
            res[i] = ((r + 1) % MOD * gain - moved + MOD) % MOD;  // viz: query
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        long[] points = new long[k + 1];
        for (int i = 0; i <= k; i++) points[i] = in.nextLong();
        long[][] queries = new long[q][2];
        for (long[] pair : queries) {
            pair[0] = in.nextLong();
            pair[1] = in.nextLong();
        }
        for (long v : seasonScores(k, points, queries)) System.out.println(v);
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
