import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static void transform(long[] a) {
        for (int h = 1; h < a.length; h *= 2)
            for (int i = 0; i < a.length; i += 2 * h)
                for (int j = i; j < i + h; j++) {
                    long u = a[j], v = a[j + h];
                    a[j] = (u + v) % MOD;
                    a[j + h] = (u - v + MOD) % MOD;
                }
    }

    // Return the 2^m counts modulo 998244353.
    static long[] stampCounts(int m, int k, int[] code) {
        // TODO: your code here
        return new long[1 << m];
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
