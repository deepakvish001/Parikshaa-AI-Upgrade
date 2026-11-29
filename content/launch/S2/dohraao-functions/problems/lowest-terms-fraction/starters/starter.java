import java.io.*;
import java.util.*;

public class Main {
    // Return the gcd of a and b with Euclid's rule.
    static long gcdOf(long a, long b) {
        // TODO: your code here
        return 1;
    }

    // Add the fraction p/q in lowest terms to out, as "p/q" and a newline.
    // Tip: divide both sides by gcdOf(p, q).
    static void printLowest(long p, long q, StringBuilder out) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long p = in.nextLong(), q = in.nextLong();
            printLowest(p, q, out);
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
