import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long[][] multiply(long[][] x, long[][] y) {
        long[][] out = new long[x.length][y[0].length];
        for (int i = 0; i < x.length; i++)
            for (int k = 0; k < y.length; k++)
                for (int j = 0; j < y[0].length; j++) out[i][j] = (out[i][j] + x[i][k] * y[k][j]) % M;
        return out;
    }

    static long[][] add(long[][] x, long[][] y) {
        long[][] out = new long[x.length][x[0].length];
        for (int i = 0; i < x.length; i++)
            for (int j = 0; j < x[0].length; j++) out[i][j] = (x[i][j] + y[i][j]) % M;
        return out;
    }

    static long[] nightTotals(long D, int A, long[][] fixed) {
        // TODO: your code here
        return new long[] {0, 0};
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
