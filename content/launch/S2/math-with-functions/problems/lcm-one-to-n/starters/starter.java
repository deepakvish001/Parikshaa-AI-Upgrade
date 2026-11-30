import java.io.*;
import java.util.*;

public class Main {
    // Return the greatest common divisor of a and b.
    static long gcdOf(long a, long b) {
        // TODO: your code here
        return 1;
    }

    // Return the least common multiple of a and b. Tip: use gcdOf.
    static long lcmOf(long a, long b) {
        // TODO: your code here
        return 0;
    }

    // Return the lcm of all numbers 1, 2, ..., n. Tip: use lcmOf.
    static long lcmOneTo(int n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            out.append(lcmOneTo(n)).append('\n');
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
