import java.io.*;
import java.util.*;

public class Main {
    // x[0..n-1] are the positions. Return the total power modulo 1000000007.
    static long totalPower(int n, long[] x) {
        final long mod = 1000000007L;
        Arrays.sort(x);
        long w0 = 0, w1 = 0, w2 = 0, t0 = 0, t1 = 0, t2 = 0, total = 0;
        for (long v : x) {
            long square = v * v % mod;
            long here = (square * t0 % mod - 2 * v % mod * t1 % mod + t2 + mod) % mod;
            total = (total + here) % mod;  // viz: add
            t0 = (2 * t0 + w0 + 2) % mod;
            t1 = (2 * t1 + w1 + 2 * v) % mod;
            t2 = (2 * t2 + w2 + 2 * square) % mod;
            w0 = (2 * w0 + 1) % mod;
            w1 = (2 * w1 + v) % mod;
            w2 = (2 * w2 + square) % mod;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        System.out.println(totalPower(n, x));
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
