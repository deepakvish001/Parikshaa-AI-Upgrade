import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;

    // Mistake: int entries, so x[i][0] * y[0][j] is an int product and overflows past 2^31 - 1
    static int[][] mul(int[][] x, int[][] y) {
        int[][] z = new int[2][2];
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++)
                z[i][j] = (x[i][0] * y[0][j] + x[i][1] * y[1][j]) % MOD;
        return z;
    }

    static int fib(long n) {
        int[][] r = {{1, 0}, {0, 1}};
        int[][] b = {{1, 1}, {1, 0}};
        while (n > 0) {
            if ((n & 1) == 1) r = mul(r, b);
            b = mul(b, b);
            n >>= 1;
        }
        return r[0][1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) out.append(fib(in.nextLong())).append('\n');
        System.out.print(out);
    }
}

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
