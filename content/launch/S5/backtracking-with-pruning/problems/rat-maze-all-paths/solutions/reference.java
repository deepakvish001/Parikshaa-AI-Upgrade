import java.io.*;
import java.util.*;

public class Main {
    // The four moves in dictionary order of their letters: D < L < R < U.
    static final int[] DR = {1, 0, 0, -1};
    static final int[] DC = {0, -1, 1, 0};
    static final char[] LETTER = {'D', 'L', 'R', 'U'};

    static int n;
    static String[] grid;
    static boolean[][] visited;
    static int count = 0;

    // The rat stands on (r, c); path holds the letters of the moves so far and every cell
    // on the way is marked in visited. Append every way to reach the corner (n - 1, n - 1) to out.
    static void findPaths(int r, int c, StringBuilder path, StringBuilder out) {
        if (r == n - 1 && c == n - 1) {
            out.append(path).append('\n');  // viz: found
            count++;
            return;
        }
        for (int k = 0; k < 4; k++) {
            int nr = r + DR[k], nc = c + DC[k];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr].charAt(nc) == '1' && !visited[nr][nc]) {
                visited[nr][nc] = true;
                path.append(LETTER[k]);  // viz: move
                findPaths(nr, nc, path, out);
                path.setLength(path.length() - 1);
                visited[nr][nc] = false;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        grid = new String[n];
        for (int r = 0; r < n; r++) grid[r] = in.next();
        visited = new boolean[n][n];
        StringBuilder out = new StringBuilder();
        if (grid[0].charAt(0) == '1') {
            visited[0][0] = true;
            findPaths(0, 0, new StringBuilder(), out);
        }
        out.append(count).append('\n');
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
