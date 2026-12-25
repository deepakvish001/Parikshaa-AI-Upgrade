import java.io.*;
import java.util.*;

public class Main {
    // cost[i][j] is the patch price, -1 is a pillar. Return the smallest total.
    static int cheapestCover(int h, int w, int[][] cost) {
        int big = 1000000000;
        int[] best = new int[1 << h], nxt = new int[1 << h];
        Arrays.fill(best, big);
        best[0] = 0;
        for (int j = 0; j < w; j++) {
            for (int i = 0; i < h; i++) {
                int bit = 1 << i, price = cost[i][j];
                boolean right = j + 1 < w && cost[i][j + 1] >= 0;
                boolean down = i + 1 < h && cost[i + 1][j] >= 0;
                Arrays.fill(nxt, big);
                for (int mask = 0; mask < (1 << h); mask++) {
                    int v = best[mask];
                    if (v == big) continue;
                    if ((mask & bit) != 0) {
                        nxt[mask ^ bit] = Math.min(nxt[mask ^ bit], v);
                        continue;
                    }
                    if (price < 0) {
                        nxt[mask] = Math.min(nxt[mask], v);
                        continue;
                    }
                    nxt[mask] = Math.min(nxt[mask], v + price);
                    if (right) nxt[mask | bit] = Math.min(nxt[mask | bit], v);
                    if (down && (mask & (bit << 1)) == 0) nxt[mask | (bit << 1)] = Math.min(nxt[mask | (bit << 1)], v);
                }
                int[] t = best; best = nxt; nxt = t;  // viz: cell
            }
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt();
        int[][] cost = new int[h][w];
        for (int i = 0; i < h; i++) for (int j = 0; j < w; j++) cost[i][j] = in.nextInt();
        System.out.println(cheapestCover(h, w, cost));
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
