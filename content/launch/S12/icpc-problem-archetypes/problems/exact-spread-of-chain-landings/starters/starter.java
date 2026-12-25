import java.io.*;
import java.util.*;

public class Main {

    // Return {p, q} of the variance in lowest terms.
    static java.math.BigInteger[] wearSpread(long n, long m, long a, long b) {
        // TODO: your code here
        return new java.math.BigInteger[] {java.math.BigInteger.ZERO, java.math.BigInteger.ONE};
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
