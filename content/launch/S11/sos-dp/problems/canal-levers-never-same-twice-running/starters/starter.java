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
        // TODO: your code here
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
