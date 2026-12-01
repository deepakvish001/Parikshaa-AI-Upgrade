import java.io.*;
import java.util.*;

public class Main {
    // Bug: paints a tile only when the robot moves onto it, so the start tile is
    // missing unless the robot comes back to it later. On sample 2 (a 1 x 1
    // courtyard) it prints 0 instead of 1.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int r = Integer.parseInt(st.nextToken()) - 1;
        int c = Integer.parseInt(st.nextToken()) - 1;
        char[][] grid = new char[n][];
        for (int i = 0; i < n; i++) grid[i] = br.readLine().trim().toCharArray();
        String cmds = br.readLine().trim();
        boolean[][] painted = new boolean[n][m];
        int count = 0;
        for (int k = 0; k < cmds.length(); k++) {
            char ch = cmds.charAt(k);
            int nr = r, nc = c;
            if (ch == 'U') nr--;
            else if (ch == 'D') nr++;
            else if (ch == 'L') nc--;
            else nc++;
            if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == '.') {
                r = nr;
                c = nc;
                if (!painted[r][c]) {
                    painted[r][c] = true;
                    count++;
                }
            }
        }
        System.out.print(count + "\n" + (r + 1) + " " + (c + 1) + "\n");
    }
}
