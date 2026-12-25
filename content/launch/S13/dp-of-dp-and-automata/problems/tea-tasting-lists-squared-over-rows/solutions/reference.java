import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static int pairsOfLists(long n, long k) {
        // the sums over all rows: f*f, f*last[c], last[c]*last[c], last[c]*last[e] with c != e
        long[][] move = {
            {4 * k, -4, 1, 0},
            {2 * k, 2 * k - 3, 0, -1},
            {k, 0, k - 1, 0},
            {0, 2 * (k - 1), 0, k - 2},
        };
        for (long[] row : move) for (int c = 0; c < 4; c++) row[c] = (row[c] % MOD + MOD) % MOD;
        long[] sums = {1, 0, 0, 0};
        while (n > 0) {
            if ((n & 1) == 1) {
                long[] fresh = new long[4];
                for (int r = 0; r < 4; r++) {
                    for (int c = 0; c < 4; c++) fresh[r] = (fresh[r] + move[r][c] * sums[c]) % MOD;  // viz: row
                }
                sums = fresh;
            }
            long[][] twice = new long[4][4];
            for (int r = 0; r < 4; r++)
                for (int c = 0; c < 4; c++)
                    for (int i = 0; i < 4; i++) twice[r][c] = (twice[r][c] + move[r][i] * move[i][c]) % MOD;
            move = twice;
            n >>= 1;
        }
        return (int) sums[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), k = in.nextLong();
        System.out.println(pairsOfLists(n, k));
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
