import java.io.*;
import java.util.*;

public class Main {
    // Return how many i in 1..n have gcd(i, n) == 1.
    static long countCoprime(long n) {
        // TODO: your code here
        return 0;
    }

    // Return how many pairs i < j <= n have gcd(i, j) == 1.
    // Tip: fix the bigger number j and use countCoprime.
    static long countPairs(long n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(countPairs(n)).append('\n');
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
