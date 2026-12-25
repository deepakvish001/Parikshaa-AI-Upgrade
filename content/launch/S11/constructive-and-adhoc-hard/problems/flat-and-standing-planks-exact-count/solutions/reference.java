import java.io.*;
import java.util.*;

public class Main {
    // Return n strings of length m ('-', '|', pillar '#') with exactly h flat planks, or null if none.
    static String[] layPlanks(int n, int m, int h, int r, int c) {
        if (n % 2 == 0 || m % 2 == 0 || (r + c) % 2 != 0) return null;
        int most = (n * m - 1) / 2 - (r % 2 == 1 ? (n - 1) / 2 : (n + 1) / 2);
        int least = c % 2 == 1 ? (m - 1) / 2 : (m + 1) / 2;
        if (h < least || h > most || (most - h) % 2 != 0) return null;
        char[][] grid = new char[n][m];
        for (char[] row : grid) Arrays.fill(row, '-');
        int R = r - 1, C = c - 1;
        List<int[]> squares = new ArrayList<>();
        List<Integer> pairs = new ArrayList<>();
        grid[R][C] = '#';
        if (r % 2 == 1) {
            for (int i = 0; i < R; i += 2) pairs.add(i);
            for (int i = R + 1; i < n; i += 2) pairs.add(i);
        } else {
            grid[R - 1][C + 1] = grid[R][C + 1] = '|';
            grid[R][C - 1] = grid[R + 1][C - 1] = '|';
            for (int j = 0; j < C - 1; j += 2) squares.add(new int[] {R - 1, j});
            for (int j = C + 2; j < m; j += 2) squares.add(new int[] {R - 1, j});
            for (int i = 0; i < R - 1; i += 2) pairs.add(i);
            for (int i = R + 2; i < n; i += 2) pairs.add(i);
        }
        for (int i : pairs) {
            grid[i][0] = grid[i + 1][0] = '|';
            for (int j = 1; j < m; j += 2) squares.add(new int[] {i, j});
        }
        for (int s = 0; s < (most - h) / 2; s++) {
            int i = squares.get(s)[0], j = squares.get(s)[1];
            grid[i][j] = grid[i][j + 1] = grid[i + 1][j] = grid[i + 1][j + 1] = '|';  // viz: turn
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
            int n = in.nextInt(), m = in.nextInt(), h = in.nextInt(), r = in.nextInt(), c = in.nextInt();
            String[] rows = layPlanks(n, m, h, r, c);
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
