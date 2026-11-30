import java.io.*;
import java.util.*;

public class Main {
    // Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Divide first, then multiply. The answer can reach about 10^18, so everything is long.
    static long lcmOf(long a, long b) {
        return a / gcdOf(a, b) * b;
    }

    // One test case: three gaps in, one time out.
    static void solve(In in, StringBuilder out) throws IOException {
        long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
        long ab = lcmOf(a, b);              // viz: ab
        long answer = lcmOf(ab, c);         // viz: abc
        out.append(answer).append('\n');    // viz: print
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
