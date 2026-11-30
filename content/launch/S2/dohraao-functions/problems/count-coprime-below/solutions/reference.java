import java.io.*;
import java.util.*;

public class Main {
    // Start with all n numbers. For every distinct prime p of n, remove the
    // multiples of p: result = result / p * (p - 1). Each prime is used once.
    static long countCoprime(long n) {
        long result = n;
        long m = n;
        for (long p = 2; p * p <= m; p++) {
            if (m % p == 0) {
                while (m % p == 0) m /= p;
                result = result / p * (p - 1);  // viz: factor
            }
        }
        if (m > 1) {
            // One prime bigger than the square root of what is left.
            result = result / m * (m - 1);  // viz: leftover
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = countCoprime(n);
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
