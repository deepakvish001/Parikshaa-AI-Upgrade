import java.io.*;
import java.util.*;

public class Main {
    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};

    // Wrong: reads g[nr][nc] with no bounds check. For a land cell on the edge of the map the
    // neighbour is outside the array, and Java throws ArrayIndexOutOfBoundsException.
    static int countLone(char[][] g) {
        int n = g.length, m = g[0].length, lone = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) {
                if (g[r][c] != '#') continue;
                int friends = 0;
                for (int k = 0; k < 4; k++)
                    if (g[r + DR[k]][c + DC[k]] == '#') friends++;
                if (friends == 0) lone++;
            }
        return lone;
    }

    static int countBorder(char[][] g) {
        int n = g.length, m = g[0].length, border = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++)
                if (g[r][c] == '#' && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) border++;
        return border;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = in.next().toCharArray();
        System.out.println(countLone(g) + " " + countBorder(g));
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
