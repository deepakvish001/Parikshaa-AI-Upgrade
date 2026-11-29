import java.io.*;
import java.util.*;

public class Main {
    // Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
    static long gcdOf(long a, long b) {
        // TODO: your code here
        return 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            // TODO: use gcdOf to bring a:b to lowest terms
            long p = a;
            long q = b;
            out.append(p).append(':').append(q).append('\n');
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
