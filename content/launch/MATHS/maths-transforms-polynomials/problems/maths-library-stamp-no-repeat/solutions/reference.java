import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static void transform(long[] a) {
        for (int h = 1; h < a.length; h *= 2)
            for (int i = 0; i < a.length; i += 2 * h)
                for (int j = i; j < i + h; j++) {
                    long u = a[j], v = a[j + h];
                    a[j] = (u + v) % MOD;
                    a[j + h] = (u - v + MOD) % MOD;
                }
    }

    // Return the 2^m counts modulo 998244353.
    static long[] stampCounts(int m, int k, int[] code) {
        long n = code.length;
        int size = 1 << m;
        long[] f = new long[size], res = new long[size];
        for (int c : code) f[c]++;
        transform(f);
        for (int s = 0; s < size; s++) {
            long sign = f[s], a = 0, b = 1, q = n - 1;
            for (int i = 29; i >= 0; i--) {
                long na = a * ((2 * b - sign * a % MOD + MOD) % MOD) % MOD;
                long nb = (b * b - q * (a * a % MOD) % MOD + MOD) % MOD;
                a = na;
                b = nb;
                if (((k - 1) >> i & 1) == 1) {
                    long c = (sign * b - q * a % MOD + MOD) % MOD;
                    a = b;
                    b = c;
                }
            }
            res[s] = (sign * b - n * a % MOD + MOD) % MOD;  // viz: index
        }
        transform(res);
        long share = 1, base = size, e = MOD - 2;
        for (; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) share = share * base % MOD;
        for (int i = 0; i < size; i++) res[i] = res[i] * share % MOD;
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), k = in.nextInt();
        int[] code = new int[n];
        for (int i = 0; i < n; i++) code[i] = in.nextInt();
        long[] res = stampCounts(m, k, code);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) out.append(i > 0 ? " " : "").append(res[i]);
        System.out.println(out);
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
