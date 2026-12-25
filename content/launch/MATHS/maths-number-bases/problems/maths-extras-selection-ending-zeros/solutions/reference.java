import java.io.*;
import java.util.*;

public class Main {
    static long powerInFactorial(long x, long p) {
        long total = 0;
        while (x > 0) {
            x /= p;
            total += x;
        }
        return total;
    }

    // queries[i] is {n, r, b}. Return the zero counts.
    static long[] endingZeros(long[][] queries) {
        long[] res = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long n = queries[i][0], r = queries[i][1];
            long best = -1, rest = queries[i][2];
            for (long p = 2; rest > 1; p++) {
                if (p * p > rest) p = rest;
                if (rest % p != 0) continue;
                int a = 0;
                while (rest % p == 0) {
                    rest /= p;
                    a++;
                }
                long e = powerInFactorial(n, p) - powerInFactorial(r, p) - powerInFactorial(n - r, p);
                best = best < 0 ? e / a : Math.min(best, e / a);  // viz: prime
            }
            res[i] = best;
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
        for (long v : endingZeros(queries)) out.append(v).append('\n');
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
