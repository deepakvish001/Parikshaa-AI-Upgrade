import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1000000007L;

    static long inverse(long v) {
        long r = 1, e = P - 2;
        v = (v % P + P) % P;
        while (e > 0) {
            if ((e & 1) == 1) r = r * v % P;
            v = v * v % P;
            e >>= 1;
        }
        return r;
    }

    // tile i is at x[i] with the number y[i]. Return {a, b, c}.
    static long[] findRule(long[] x, long[] y) {
        int n = x.length;
        SplittableRandom rng = new SplittableRandom();
        while (true) {
            int i = rng.nextInt(n), j = rng.nextInt(n), k = rng.nextInt(n);
            if (i == j || j == k || i == k) continue;
            long s1 = (y[j] - y[i] + P) % P * inverse(x[j] - x[i]) % P;
            long s2 = (y[k] - y[j] + P) % P * inverse(x[k] - x[j]) % P;
            long a = (s2 - s1 + P) % P * inverse(x[k] - x[i]) % P;
            long b = (s1 - a * ((x[i] + x[j]) % P) % P + P) % P;
            long c = (y[i] - x[i] * ((b + a * x[i]) % P) % P + P) % P;
            int fits = 0;
            for (int t = 0; t < n; t++) {
                fits += ((a * x[t] + b) % P * x[t] + c) % P == y[t] ? 1 : 0;  // viz: test
            }
            if (fits >= n / 2 + 2) return new long[] {a, b, c};
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] r = findRule(x, y);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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
