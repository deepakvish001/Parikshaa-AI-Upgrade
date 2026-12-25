import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static void transform(long[] v) {
        int size = v.length;
        for (int h = 1; h < size; h *= 2)
            for (int s = 0; s < size; s += 2 * h)
                for (int i = s; i < s + h; i++) {
                    long p = v[i], r = v[i + h];
                    v[i] = (p + r) % M;
                    v[i + h] = (p - r + M) % M;
                }
    }

    // sequences of k pulls for one transform index
    static long walks(long c, long n, int k) {
        long cm = (c % M + M) % M;
        if (k == 1) return cm;
        long d = n - 1, u = 0, w = 1;
        for (int bit = 30; bit >= 0; bit--) {
            long u2 = u * ((2 * w - cm * u % M + M) % M) % M;
            long w2 = (w * w % M - d * (u * u % M) % M + M) % M;
            u = u2;
            w = w2;
            if (((k - 2) >> bit & 1) != 0) {
                long next = (cm * w - d * u % M + M) % M;
                u = w;
                w = next;
            }
        }
        long second = ((cm * cm - n) % M + M) % M;
        return (second * w % M - d * cm % M * u % M + M) % M;
    }

    static long[] leverWays(int m, int k, int[] a, int[] t) {
        int size = 1 << m;
        long[] cnt = new long[size];
        for (int x : a) cnt[x]++;
        transform(cnt);
        long n = a.length;
        java.util.HashMap<Long, Long> seen = new java.util.HashMap<>();
        long[] val = new long[size];
        for (int x = 0; x < size; x++) {
            long c = cnt[x] <= n ? cnt[x] : cnt[x] - M;
            if (!seen.containsKey(c)) seen.put(c, walks(c, n, k));
            val[x] = seen.get(c);  // viz: each
        }
        transform(val);
        long inv = 1, base = size, e = M - 2;
        while (e > 0) {
            if ((e & 1) == 1) inv = inv * base % M;
            base = base * base % M;
            e >>= 1;
        }
        long[] out = new long[t.length];
        for (int i = 0; i < t.length; i++) out[i] = val[t[i]] * inv % M;
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] a = new int[n], t = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) t[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : leverWays(m, k, a, t)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
