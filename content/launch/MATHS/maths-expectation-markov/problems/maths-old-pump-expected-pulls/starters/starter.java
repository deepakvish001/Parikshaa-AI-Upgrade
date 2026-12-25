import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long base, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return r;
    }

    // a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
    static long expectedPulls(int n, int[] a) {
        // TODO: your code here
        return 0;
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
