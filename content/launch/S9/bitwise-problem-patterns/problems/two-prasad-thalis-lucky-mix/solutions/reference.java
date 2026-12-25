import java.io.*;
import java.util.*;

public class Main {
    // each query is {a, b, k}. Return the fewest ladoos to add for each.
    static long[] fewestLadoos(long[][] queries) {
        long[] answers = new long[queries.length];
        final long NONE = Long.MAX_VALUE;
        for (int i = 0; i < queries.length; i++) {
            long a = queries[i][0], b = queries[i][1], k = queries[i][2];
            long[] best = {0, NONE, NONE, NONE};
            long[] after = new long[4];
            for (int bit = 60; bit >= 0; bit--) {
                int lowA = (int) ((a >> bit) & 1), lowB = (int) ((b >> bit) & 1), one = (int) ((k >> bit) & 1);
                java.util.Arrays.fill(after, NONE);
                for (int state = 0; state < 4; state++) {
                    if (best[state] == NONE) continue;
                    for (int x = 0; x < 2; x++) {
                        int y = x ^ one;
                        if (((state & 1) == 0 && x < lowA) || ((state & 2) == 0 && y < lowB)) continue;
                        int to = state | (x > lowA ? 1 : 0) | (y > lowB ? 2 : 0);
                        long value = 2 * best[state] + (x & y);
                        after[to] = Math.min(after[to], value);
                    }
                }
                System.arraycopy(after, 0, best, 0, 4);  // viz: bit
            }
            long shared = Math.min(Math.min(best[0], best[1]), Math.min(best[2], best[3]));
            answers[i] = (k - a) + 2 * shared - b;  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[][] queries = new long[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long answer : fewestLadoos(queries)) out.append(answer).append('\n');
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
