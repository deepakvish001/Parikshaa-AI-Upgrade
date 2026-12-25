import java.io.*;
import java.util.*;

public class Main {
    static int countRows(int n, int[] slips) {
        final long mod = 998244353;
        long[][] ways = new long[3][n + 2];
        ways[0][0] = 1;
        for (int i = 0; i < n; i++) {
            int want = slips[i];
            long[][] nw = new long[3][n + 2];
            for (int j = 0; j <= i; j++) {
                long x = ways[0][j], y = ways[1][j], z = ways[2][j];
                if (want == -1 || want == 2) {
                    nw[0][j + 1] += x * (j + 1);
                    nw[1][j + 1] += y * j;
                    if (j > 0) nw[2][j + 1] += z * (j - 1);
                }
                if (want == -1 || want == 1) {
                    if (j > 0) {
                        nw[0][j] += x * (2 * j);
                        nw[1][j] += y * (2 * j - 1);
                        nw[2][j] += z * (2 * j - 2);
                    }
                    nw[1][j + 1] += 2 * x;
                    nw[2][j + 1] += y;
                }
                if (want == -1 || want == 0) {
                    if (j >= 2) {
                        nw[0][j - 1] += x * (j - 1);
                        nw[1][j - 1] += y * (j - 1);
                        nw[2][j - 1] += z * (j - 1);
                    }
                    if (j > 0) {
                        nw[1][j] += 2 * x;
                        nw[2][j] += y;
                    } else {
                        nw[2][1] += x;
                    }
                }
            }
            for (long[] line : nw)
                for (int j = 0; j < line.length; j++) line[j] %= mod;
            ways = nw;  // viz: pot
        }
        return (int) ways[2][1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] slips = new int[n];
        for (int i = 0; i < n; i++) slips[i] = in.nextInt();
        System.out.println(countRows(n, slips));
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
