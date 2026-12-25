import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MODP)
            if ((e & 1) == 1) r = r * b % MODP;
        return r;
    }

    // c[0] is the number of screws of size 1. Return the m probabilities mod 998244353.
    static long[] runOutChances(int[] c) {
        int m = c.length, total = 0;
        for (int i = 1; i < m; i++) total += c[i];
        long[][] ways = new long[m][total + 1];
        ways[0][0] = 1;
        for (int i = 1; i < m; i++) {
            for (int j = i; j > 0; j--) {
                for (int s = total; s >= c[i]; s--) ways[j][s] = (ways[j][s] + ways[j - 1][s - c[i]]) % MODP;  // viz: take
            }
        }
        long[] inverse = new long[total + 1], group = new long[m];
        for (int s = 0; s <= total; s++) inverse[s] = power(c[0] + s, MODP - 2);
        for (int j = 0; j < m; j++) {
            for (int s = 0; s <= total; s++) group[j] = (group[j] + ways[j][s] * inverse[s]) % MODP;
            group[j] = group[j] * c[0] % MODP;  // viz: group
        }
        long[][] choose = new long[m][m];
        for (int j = 0; j < m; j++) {
            choose[j][0] = 1;
            for (int r = 1; r <= j; r++) choose[j][r] = (choose[j - 1][r - 1] + choose[j - 1][r]) % MODP;
        }
        long[] result = new long[m];
        for (int r = 0; r < m; r++) {
            long value = 0;
            for (int j = r; j < m; j++) {
                long term = choose[j][r] * group[j] % MODP;
                value = (value + ((j - r) % 2 == 1 ? MODP - term : term)) % MODP;
            }
            result[r] = value;  // viz: exact
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        long[] result = runOutChances(c);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < m; i++) out.append(result[i]).append(i + 1 < m ? " " : "\n");
        System.out.print(out);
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
