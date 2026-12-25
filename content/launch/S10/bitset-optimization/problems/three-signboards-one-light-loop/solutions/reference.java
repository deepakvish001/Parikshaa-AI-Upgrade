import java.io.*;
import java.util.*;

public class Main {
    static long cheapestLoop(long[] cost, int[][] pairs) {
        int n = cost.length, words = (n + 63) / 64;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> Long.compare(cost[i], cost[j]));
        int[] place = new int[n];
        for (int p = 0; p < n; p++) place[order[p]] = p;
        long[][] near = new long[n][words];
        for (int[] e : pairs) {
            int x = place[e[0] - 1], y = place[e[1] - 1];
            near[x][y / 64] |= 1L << (y % 64);
            near[y][x / 64] |= 1L << (x % 64);
        }
        long best = -1;
        for (int[] e : pairs) {
            int x = place[e[0] - 1], y = place[e[1] - 1];
            for (int w = 0; w < words; w++) {
                long both = near[x][w] & near[y][w];  // viz: wire
                if (both != 0) {
                    int z = w * 64 + Long.numberOfTrailingZeros(both);
                    long total = cost[order[x]] + cost[order[y]] + cost[order[z]];
                    if (best < 0 || total < best) best = total;
                    break;
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] cost = new long[n];
        for (int i = 0; i < n; i++) cost[i] = in.nextLong();
        int[][] pairs = new int[m][2];
        for (int i = 0; i < m; i++) {
            pairs[i][0] = in.nextInt();
            pairs[i][1] = in.nextInt();
        }
        System.out.println(cheapestLoop(cost, pairs));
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
