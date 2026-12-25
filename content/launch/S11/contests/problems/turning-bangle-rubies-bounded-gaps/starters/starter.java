import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long x, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, x = x * x % MOD)
            if ((e & 1) == 1) r = r * x % MOD;
        return r;
    }

    // Return the number of designs modulo 998244353.
    static long countBangles(int n, int m, int a, int b) {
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
