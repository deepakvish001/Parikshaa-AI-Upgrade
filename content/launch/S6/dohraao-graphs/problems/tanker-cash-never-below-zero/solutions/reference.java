import java.io.*;
import java.util.*;

public class Main {
    static long mostCash(int n, int c, int[][] roads) {
        long top = 1000000000000000000L;
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        best[1] = c;
        for (int turn = 0; turn < 3 * n; turn++) {
            boolean changed = false;
            for (int[] e : roads) {
                int u = e[0], v = e[1], w = e[2];
                if (best[u] < 0) continue;
                long cash = best[u] == top ? top : best[u] + w;  // viz: try
                if (cash < 0) continue;
                if (cash > best[v]) {
                    best[v] = turn >= n ? top : cash;
                    changed = true;
                }
            }
            if (!changed) break;
        }
        return best[n] == top ? -2 : best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), c = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        System.out.println(mostCash(n, c, roads));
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
