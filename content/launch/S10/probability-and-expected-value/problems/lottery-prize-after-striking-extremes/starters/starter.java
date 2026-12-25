import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long choose(long[] fact, long[] inv, int x, int y) {
        return y >= 0 && y <= x ? fact[x] * inv[y] % M * inv[x - y] % M : 0;
    }

    static long expectedPrize(int k, int[] a) {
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
