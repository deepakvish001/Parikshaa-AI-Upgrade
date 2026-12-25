import java.io.*;
import java.util.*;

public class Main {
    // r[i], c[j]: tallest stack of row i and column j. Return the grid of heights, or null if there is no model.
    static int[][] buildModel(int[] r, int[] c, long V) {
        int n = r.length, m = c.length;
        int topR = 0, topC = 0;
        for (int x : r) topR = Math.max(topR, x);
        for (int y : c) topC = Math.max(topC, y);
        if (topR != topC) return null;
        int[] rows = order(r), cols = order(c);
        int[][] grid = new int[n][m];
        long low = 0, high = 0;
        for (int i = 0, j = 0; i < n || j < m;) {
            int needRow = i < n ? r[rows[i]] : -1;
            int needCol = j < m ? c[cols[j]] : -1;
            int h = Math.max(needRow, needCol);
            int a = needRow == h ? rows[i] : rows[0];
            int b = needCol == h ? cols[j] : cols[0];
            grid[a][b] = h;  // viz: peak
            low += h;
            if (needRow == h) i++;
            if (needCol == h) j++;
        }
        for (int x : r)
            for (int y : c) high += Math.min(x, y);
        if (V < low || V > high) return null;
        long extra = V - low;
        for (int a = 0; a < n; a++) {
            for (int b = 0; b < m; b++) {
                long add = Math.min(extra, Math.min(r[a], c[b]) - grid[a][b]);
                grid[a][b] += (int) add;
                extra -= add;
            }
        }
        return grid;
    }

    static int[] order(int[] value) {
        long[] keys = new long[value.length];
        for (int i = 0; i < value.length; i++) keys[i] = (long) (1000000 - value[i]) * 1000 + i;
        Arrays.sort(keys);
        int[] out = new int[value.length];
        for (int i = 0; i < value.length; i++) out[i] = (int) (keys[i] % 1000);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt();
            long V = in.nextLong();
            int[] r = new int[n], c = new int[m];
            for (int i = 0; i < n; i++) r[i] = in.nextInt();
            for (int j = 0; j < m; j++) c[j] = in.nextInt();
            int[][] grid = buildModel(r, c, V);
            if (grid == null) {
                out.append("-1\n");
                continue;
            }
            for (int[] row : grid) {
                for (int b = 0; b < m; b++) out.append(b > 0 ? " " : "").append(row[b]);
                out.append('\n');
            }
        }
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
