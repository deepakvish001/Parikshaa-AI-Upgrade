import java.io.*;
import java.util.*;

public class Main {
    static int n, m;
    static char[][] grid;

    // The edge check comes first, so grid[nr][nc] is never read outside the hall.
    static boolean inside(int nr, int nc) {
        return 0 <= nr && nr < n && 0 <= nc && nc < m;
    }

    static boolean canEnter(int nr, int nc) {
        return inside(nr, nc) && grid[nr][nc] == '.';
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Integer.parseInt(st.nextToken());
        m = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int r = Integer.parseInt(st.nextToken()) - 1;
        int c = Integer.parseInt(st.nextToken()) - 1;
        grid = new char[n][];
        for (int i = 0; i < n; i++) grid[i] = br.readLine().trim().toCharArray();
        String cmds = br.readLine().trim();
        boolean[][] painted = new boolean[n][m];
        painted[r][c] = true;  // the start tile is painted before any command
        int count = 1;
        for (int k = 0; k < cmds.length(); k++) {
            char ch = cmds.charAt(k);
            int nr = r, nc = c;
            if (ch == 'U') nr--;
            else if (ch == 'D') nr++;
            else if (ch == 'L') nc--;
            else nc++;
            if (canEnter(nr, nc)) {
                r = nr;
                c = nc;
                if (!painted[r][c]) {
                    painted[r][c] = true;
                    count++;
                }
            }
            int row = r + 1, col = c + 1;                                      // viz: move
        }
        StringBuilder out = new StringBuilder();
        out.append(count).append('\n').append(r + 1).append(' ').append(c + 1).append('\n');  // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
