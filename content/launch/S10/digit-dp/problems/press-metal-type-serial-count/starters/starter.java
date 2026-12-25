import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[][] choose = new long[45][45];

    static long[] ways(int places, int[] left) {
        long[] f = new long[places + 1];
        f[0] = 1;
        for (int cap : left) {
            for (int have = places; have > 0; have--) {
                long total = f[have];
                for (int j = 1; j <= Math.min(cap, have); j++) total = (total + f[have - j] * choose[have][j]) % MOD;
                f[have] = total;
            }
        }
        return f;
    }

    // n is N as a string, stock has 10 values. Return the count modulo 1000000007.
    static long countSettable(String n, int[] stock) {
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
