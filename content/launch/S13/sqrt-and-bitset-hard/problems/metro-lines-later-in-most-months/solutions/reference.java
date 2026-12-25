import java.io.*;
import java.util.*;

public class Main {
    // delay[x] holds the m delays of line x. Return the answers in the order of the lines.
    static int[] linesBeaten(int n, int m, int t, int[][] delay) {
        final int WORDS = 16, CHUNK = WORDS * 64;
        int[][] order = new int[m][n];
        for (int d = 0; d < m; d++) {
            long[] keys = new long[n];
            for (int x = 0; x < n; x++) keys[x] = (long) -delay[x][d] * n + x;
            Arrays.sort(keys);
            for (int i = 0; i < n; i++) order[d][i] = (int) Math.floorMod(keys[i], (long) n);
        }
        int[] beaten = new int[n];
        long[][] table = new long[m][(CHUNK + 1) * WORDS];
        int[][] spot = new int[m][n];
        long[] ones = new long[WORDS], twos = new long[WORDS], fours = new long[WORDS], yes = new long[WORDS];
        int need = 8 - t;
        for (int low = 0; low < n; low += CHUNK) {
            int high = Math.min(n, low + CHUNK);
            for (int d = 0; d < m; d++) {
                long[] rows = table[d];
                Arrays.fill(rows, 0, WORDS, 0L);
                int have = 0, shown = 0;
                for (int i = 0; i < n; i++) {
                    int y = order[d][i];
                    if (i == 0 || delay[y][d] != delay[order[d][i - 1]][d]) shown = have;
                    spot[d][y] = shown;
                    if (low <= y && y < high) {
                        System.arraycopy(rows, have * WORDS, rows, (have + 1) * WORDS, WORDS);
                        have++;
                        rows[have * WORDS + ((y - low) >> 6)] |= 1L << ((y - low) & 63);
                    }
                }
            }
            for (int x = 0; x < n; x++) {
                Arrays.fill(ones, (need & 1) != 0 ? -1L : 0L);
                Arrays.fill(twos, (need & 2) != 0 ? -1L : 0L);
                Arrays.fill(fours, (need & 4) != 0 ? -1L : 0L);
                Arrays.fill(yes, 0L);
                for (int d = 0; d < m; d++) {
                    int from = spot[d][x] * WORDS;  // viz: add
                    long[] rows = table[d];
                    for (int w = 0; w < WORDS; w++) {
                        long mask = rows[from + w];
                        long carry = ones[w] & mask;
                        ones[w] ^= mask;
                        long more = twos[w] & carry;
                        twos[w] ^= carry;
                        yes[w] |= fours[w] & more;
                        fours[w] ^= more;
                    }
                }
                for (int w = 0; w < WORDS; w++) beaten[x] += Long.bitCount(yes[w]);
            }
        }
        return beaten;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[][] delay = new int[n][m];
        for (int[] row : delay) {
            for (int d = 0; d < m; d++) row[d] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : linesBeaten(n, m, t, delay)) out.append(x).append('\n');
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
