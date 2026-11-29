import java.io.*;
import java.util.*;

public class Main {
    // The 4 neighbours: up, down, left, right.
    static final int[] dr = {-1, 1, 0, 0};
    static final int[] dc = {0, 0, -1, 1};

    // Return a new grid: every '.' becomes the number of mines among its 4 neighbours, '*' stays.
    static char[][] markCounts(char[][] g) {
        int n = g.length;
        int m = g[0].length;
        char[][] result = new char[n][];
        for (int r = 0; r < n; r++) result[r] = g[r].clone();
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                if (g[r][c] == '*') continue;
                int mines = 0;
                for (int k = 0; k < 4; k++) {
                    int nr = r + dr[k];
                    int nc = c + dc[k];
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                    if (g[nr][nc] == '*') mines++;
                }
                result[r][c] = (char) ('0' + mines);  // viz: mark
            }
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = in.next().toCharArray();
        char[][] result = markCounts(g);
        StringBuilder out = new StringBuilder();
        for (int r = 0; r < n; r++) out.append(result[r]).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
