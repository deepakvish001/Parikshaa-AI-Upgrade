import java.io.*;
import java.util.*;

public class Main {
    // Count tickets 1..n from which a positive multiple of k can be kept.
    static long countLucky(long n, int k) {
        int full = (1 << k) - 1;
        int[] ids = new int[1 << k];
        int[] masks = new int[1 << k];
        int[][] moves = new int[1 << k][10];
        Arrays.fill(ids, -1);
        ids[0] = 0;
        int count = 1;
        for (int i = 0; i < count; i++) {
            int mask = masks[i], tens = 0;
            for (int r = 0; r < k; r++)
                if ((mask >> r & 1) == 1) tens |= 1 << (10 * r % k);
            for (int d = 0; d < 10; d++) {
                int shift = d % k;
                int grown = mask | (((tens << shift) | (tens >> (k - shift))) & full);
                if (d > 0) grown |= 1 << shift;
                if ((grown & 1) == 1) {
                    moves[i][d] = -1;
                    continue;
                }
                if (ids[grown] < 0) {
                    ids[grown] = count;
                    masks[count++] = grown;
                }
                moves[i][d] = ids[grown];
            }
        }
        long[] loose = new long[count];
        int tight = 0;
        for (char ch : Long.toString(n).toCharArray()) {
            long[] after = new long[count];
            for (int s = 0; s < count; s++)
                if (loose[s] != 0)
                    for (int to : moves[s])
                        if (to >= 0) after[to] += loose[s];
            if (tight >= 0) {
                for (int d = 0; d < ch - '0'; d++)
                    if (moves[tight][d] >= 0) after[moves[tight][d]]++;
                tight = moves[tight][ch - '0'];
            }
            loose = after;  // viz: digit
        }
        long losers = tight >= 0 ? 1 : 0;
        for (long ways : loose) losers += ways;
        return n + 1 - losers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        System.out.println(countLucky(n, k));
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
