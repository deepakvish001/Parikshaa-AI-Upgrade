import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;

    // price[i][j] is for the point after row i and column j (both from 0).
    static long turningCost(int r, int c, long[][] price) {
        // lines[k][mask] = ways to fill k rows so that exactly the cells of mask stick out below
        long[][] lines = new long[r + 1][];
        long[] cur = new long[1 << c];
        cur[0] = 1;
        lines[0] = cur;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                long[] nxt = new long[1 << c];
                for (int mask = 0; mask < (1 << c); mask++) {
                    long ways = cur[mask];
                    if (ways == 0) continue;
                    if ((mask >> j & 1) == 1) {
                        nxt[mask ^ (1 << j)] += ways;
                    } else {
                        nxt[mask | (1 << j)] += ways;
                        if (j + 1 < c && (mask >> (j + 1) & 1) == 0) nxt[mask | (2 << j)] += ways;
                    }
                }
                for (int mask = 0; mask < (1 << c); mask++) nxt[mask] %= P;
                cur = nxt;  // viz: cell
            }
            lines[i + 1] = cur;
        }
        long answer = 0;
        for (int k = 1; k < r; k++) {
            // table[j][x + 8] = layouts whose signed count at this point is x
            long[][] table = new long[c][17];
            for (int mask = 0; mask < (1 << c); mask++) {
                long ways = lines[k][mask] * lines[r - k][mask] % P;
                if (ways == 0) continue;
                int level = 8;
                for (int j = 0; j + 1 < c; j++) {
                    if ((mask >> j & 1) == 1) level += (j & 1) == 1 ? -1 : 1;
                    table[j][level] = (table[j][level] + ways) % P;
                }
            }
            for (int j = 0; j + 1 < c; j++) {
                long pairs = 0;
                for (int a = 0; a < 17; a++) {
                    for (int b = a + 1; b < 17; b++) {
                        pairs = (pairs + table[j][a] * table[j][b] % P * (b - a)) % P;
                    }
                }
                answer = (answer + 2 * pairs % P * (price[k - 1][j] % P)) % P;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        long[][] price = new long[r - 1][c - 1];
        for (long[] row : price) for (int j = 0; j < c - 1; j++) row[j] = in.nextLong();
        System.out.println(turningCost(r, c, price));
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
