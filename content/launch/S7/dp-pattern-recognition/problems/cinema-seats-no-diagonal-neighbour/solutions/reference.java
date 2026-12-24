import java.io.*;
import java.util.*;

public class Main {
    static int bestSeats(int[][] g) {
        int c = g[0].length;
        int[] masks = new int[1 << c];
        int n = 0;
        for (int m = 0; m < (1 << c); m++)
            if ((m & (m >> 1) & (m >> 2)) == 0) masks[n++] = m;
        int[] best = new int[n];
        int[] cur = new int[n];
        Arrays.fill(best, -1);
        best[0] = 0;
        for (int[] row : g) {
            for (int t = 0; t < n; t++) {
                int m = masks[t], value = 0;
                boolean ok = true;
                for (int j = 0; j < c; j++)
                    if ((m >> j & 1) == 1) {
                        if (row[j] < 0) ok = false;
                        value += row[j];
                    }
                cur[t] = -1;
                if (!ok) continue;
                int top = -1;
                for (int k = 0; k < n; k++)
                    if ((masks[k] & (m << 1)) == 0 && (masks[k] & (m >> 1)) == 0) top = Math.max(top, best[k]);
                cur[t] = top + value;  // viz: row
            }
            int[] swap = best;
            best = cur;
            cur = swap;
        }
        int answer = 0;
        for (int v : best) answer = Math.max(answer, v);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int[][] g = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) g[i][j] = in.nextInt();
        System.out.println(bestSeats(g));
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
