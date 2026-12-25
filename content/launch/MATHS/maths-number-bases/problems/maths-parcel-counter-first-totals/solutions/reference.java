import java.io.*;
import java.util.*;

public class Main {
    // queries[i] is {b, c, K}. Return the sums modulo 1000000007.
    static long[] firstTotals(long[][] queries) {
        final long mod = 1000000007L;
        long[] res = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long b = queries[i][0], k = queries[i][2];
            long m = queries[i][1] + 1, numbers = k + 1, worth = 1, total = 0;
            for (long p = 1; p <= k; p *= m) {
                long full = numbers / (p * m);
                long rem = numbers % (p * m);
                long q = rem / p;
                long digits = (full % mod) * (p % mod) % mod * (m * (m - 1) / 2) % mod;
                digits = (digits + (p % mod) * (q * (q - 1) / 2) + (rem % p % mod) * q) % mod;
                total = (total + digits * worth) % mod;  // viz: place
                worth = worth * b % mod;
            }
            res[i] = total;
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[][] queries = new long[t][3];
        for (int i = 0; i < t; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long v : firstTotals(queries)) out.append(v).append('\n');
        System.out.print(out);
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
