import java.io.*;
import java.util.*;

public class Main {
    static final int[] DR = {1, 0, 0, -1};
    static final int[] DC = {0, -1, 1, 0};
    static final char[] LETTER = {'D', 'L', 'R', 'U'};

    static int n;
    static String[] grid;
    static boolean[][] visited;
    static int count = 0;

    static void findPaths(int r, int c, StringBuilder path, StringBuilder out) {
        if (r == n - 1 && c == n - 1) {
            out.append(path).append('\n');
            count++;
            return;
        }
        for (int k = 0; k < 4; k++) {
            int nr = r + DR[k], nc = c + DC[k];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr].charAt(nc) == '1' && !visited[nr][nc]) {
                visited[nr][nc] = true;
                path.append(LETTER[k]);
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
        // Bug: the search starts even when the start cell (0, 0) is a wall, so a maze whose
        // start is blocked still gets the paths of its other open cells.
        visited[0][0] = true;
        findPaths(0, 0, new StringBuilder(), out);
        out.append(count).append('\n');
        System.out.print(out);
    }
}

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
