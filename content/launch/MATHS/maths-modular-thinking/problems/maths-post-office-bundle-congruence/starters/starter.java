import java.io.*;
import java.util.*;

public class Main {
    // Return {count of x in lo..hi with a*x % m == b, smallest such x or -1}.
    static long[] solveBundles(long a, long b, long m, long lo, long hi) {
        // TODO: your code here
        return new long[] {0, -1};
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
