import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    // up[i], down[i] are the weights at mark i, for i = 1..n-1. Return the answers for s = d..n-1.
    static long[] minutesUntilAlarm(int n, int d, long[] up, long[] down) {
        // TODO: your code here
        return new long[n - d];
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
