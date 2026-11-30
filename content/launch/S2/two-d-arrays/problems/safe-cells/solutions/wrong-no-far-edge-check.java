import java.io.*;
import java.util.*;

public class Main {
    static final int[] dr = {-1, 1, 0, 0};
    static final int[] dc = {0, 0, -1, 1};

    // Wrong: the bounds check only guards the top and the left edge (nr >= 0, nc >= 0). A safe cell
    // in the last row or the last column then reads g[n] or g[r][m], and Java throws
    // ArrayIndexOutOfBoundsException.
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
                    if (nr < 0 || nc < 0) continue;
                    if (g[nr][nc] == '*') mines++;
                }
                result[r][c] = (char) ('0' + mines);
            }
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = br.readLine().trim().toCharArray();
        char[][] result = markCounts(g);
        StringBuilder out = new StringBuilder();
        for (int r = 0; r < n; r++) out.append(result[r]).append('\n');
        System.out.print(out);
    }
}
