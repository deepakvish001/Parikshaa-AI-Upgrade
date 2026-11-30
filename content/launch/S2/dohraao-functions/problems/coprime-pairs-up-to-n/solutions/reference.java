import java.io.*;
import java.util.*;

public class Main {
    // How many i in 1..n have gcd(i, n) == 1: result / p * (p - 1) for every distinct prime p.
    static long countCoprime(long n) {
        long result = n;
        long m = n;
        for (long p = 2; p * p <= m; p++) {
            if (m % p == 0) {
                while (m % p == 0) m /= p;
                result = result / p * (p - 1);
            }
        }
        if (m > 1) result = result / m * (m - 1);
        return result;
    }

    // Fix the bigger number j. Its partners are the i < j with gcd(i, j) == 1,
    // and for j >= 2 that is exactly countCoprime(j). j = 1 has no smaller partner.
    static long countPairs(long n) {
        long total = 0;
        for (long j = 2; j <= n; j++) {
            long part = countCoprime(j);
            total += part;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = countPairs(n);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
