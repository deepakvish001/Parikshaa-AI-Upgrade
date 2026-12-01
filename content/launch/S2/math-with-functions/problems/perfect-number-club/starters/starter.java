import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the divisors of n that are smaller than n.
    // Tip: walk the pairs (i, n / i) while i * i <= n; remember n = 1.
    static long properDivisorSum(long n) {
        // TODO: your code here
        return 0;
    }

    // Return "PERFECT", "ABUNDANT" or "DEFICIENT" by comparing properDivisorSum(n) with n.
    static String classify(long n) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(classify(n)).append('\n');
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
