import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        long[][] z = new long[9][9];
        for (int i = 0; i < 9; i++)
            for (int k = 0; k < 9; k++)
                for (int j = 0; j < 9; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        return z;
    }

    static long countBorders(long n, long c1, long c2, long c3) {
        long pair12 = c1 % MOD * c2 % MOD;
        long[][] first = {{c1, 0, 0}, {0, c2, 0}, {pair12, pair12, c3}};
        if (n <= 3) {
            long[] row = first[(int) n - 1];
            return (row[0] + row[1] + row[2]) % MOD;
        }
        long[] colours = {c1, c2, c3};
        long[][] step = new long[9][9];
        for (int last = 0; last < 3; last++)
            for (int other = 0; other < 3; other++)
                if (other != last) step[last][3 * last + other] = colours[last];
        for (int i = 0; i < 6; i++) step[3 + i][i] = 1;
        long[] state = new long[9];
        for (int i = 0; i < 9; i++) state[i] = first[2 - i / 3][i % 3];
        for (long e = n - 3; e > 0; e >>= 1) {
            if ((e & 1) == 1) {
                long[] out = new long[9];
                for (int i = 0; i < 9; i++) {
                    for (int j = 0; j < 9; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;  // viz: row
                }
                state = out;
            }
            step = times(step, step);
        }
        return (state[0] + state[1] + state[2]) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        System.out.println(countBorders(n, in.nextLong(), in.nextLong(), in.nextLong()));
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
