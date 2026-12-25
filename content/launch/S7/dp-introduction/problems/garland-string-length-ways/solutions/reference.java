import java.io.*;
import java.util.*;

public class Main {
    static int garlandWays(int n, int lo, int hi) {
        final long M = 1000000007;
        long[] ways = new long[n + 1];
        ways[0] = 1;
        long window = 0;
        for (int i = 1; i <= n; i++) {
            if (i >= lo) window = (window + ways[i - lo]) % M;
            if (i > hi) window = (window - ways[i - hi - 1] + M) % M;
            ways[i] = window;  // viz: size
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        System.out.println(garlandWays(n, lo, hi));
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
