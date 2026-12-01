import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        // Base case: gcd(a, 0) = a.
        if (b == 0) {
            return a;  // viz: base
        }
        // Euclid's rule: gcd(a, b) = gcd(b, a % b). The second number gets smaller.
        long r = a % b;  // viz: step
        return gcdOf(b, r);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            long answer = gcdOf(a, b);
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
