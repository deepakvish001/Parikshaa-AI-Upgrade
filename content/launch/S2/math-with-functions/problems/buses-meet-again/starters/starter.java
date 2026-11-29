import java.io.*;
import java.util.*;

public class Main {
    // Return the greatest common divisor of a and b (Euclid).
    static long gcdOf(long a, long b) {
        // TODO: your code here
        return 1;
    }

    // Return the least common multiple of a and b.
    // Tip: divide first, then multiply: a / gcdOf(a, b) * b.
    static long lcmOf(long a, long b) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            out.append(lcmOf(a, b)).append('\n');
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
