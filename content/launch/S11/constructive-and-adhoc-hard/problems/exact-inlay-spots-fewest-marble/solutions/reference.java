import java.io.*;
import java.util.*;

public class Main {
    static long[] bestBlock(int rows, int cols, int a, int b, int k) {
        long[] best = {Long.MAX_VALUE, 0, 0, 0};
        for (int height = a; height <= rows; height++) {
            int q = k / (height - a + 1), r = k % (height - a + 1);
            int width = q + b - 1;
            long cost = (long) height * width + (r > 0 ? r + a - 1 : 0);  // viz: try
            if (width + (r > 0 ? 1 : 0) <= cols && cost < best[0]) best = new long[] {cost, height, width, r > 0 ? r + a - 1 : 0};
        }
        return best;
    }

    // Return n strings of length m ('#' marble, '.' plain), or null if k places are impossible.
    static String[] layMarble(int n, int m, int a, int b, int k) {
        if (k > (long) Math.max(0, n - a + 1) * Math.max(0, m - b + 1)) return null;
        char[][] grid = new char[n][m];
        for (char[] row : grid) Arrays.fill(row, '.');
        if (k > 0) {
            long[] pick = bestBlock(n, m, a, b, k);
            int height = (int) pick[1], width = (int) pick[2], extra = (int) pick[3];
            for (int i = 0; i < height; i++)
                for (int j = 0; j < width; j++) grid[i][j] = '#';
            for (int i = 0; i < extra; i++) grid[i][width] = '#';
        }
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = new String(grid[i]);
        return rows;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt(), a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
            String[] rows = layMarble(n, m, a, b, k);
            if (rows == null) out.append("-1\n");
            else for (String row : rows) out.append(row).append('\n');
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
