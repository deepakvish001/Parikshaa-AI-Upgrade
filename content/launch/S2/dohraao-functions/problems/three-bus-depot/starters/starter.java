import java.io.*;
import java.util.*;

public class Main {
    // Return the gcd of a and b with Euclid's rule.
    static long gcdOf(long a, long b) {
        // TODO: your code here
        return 1;
    }

    // Return the lcm of a and b. Tip: divide by the gcd first, then multiply.
    static long lcmOf(long a, long b) {
        // TODO: your code here
        return 0;
    }

    // One test case: read three gaps, print the first time all three buses leave together.
    static void solve(In in, StringBuilder out) throws IOException {
        long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
        out.append(lcmOf(lcmOf(a, b), c)).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in, out);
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
