import java.util.*;

public class Main {
    static int R, C;
    static final int[] DR = {1, 0, 0, -1};
    static final int[] DC = {0, -1, 1, 0};
    static final char[] NAME = {'D', 'L', 'R', 'U'};
    static StringBuilder path = new StringBuilder();   // one builder, cut back with setLength
    static ArrayList<String> paths = new ArrayList<>();

    // Walk from (r, c) to the bottom-right cell without stepping on a cell twice.
    static void walk(char[][] g, int r, int c) {
        if (r == R - 1 && c == C - 1) {
            paths.add(path.toString());
            return;
        }
        g[r][c] = '#';                               // mark: we are standing here
        for (int d = 0; d < 4; d++) {
            int nr = r + DR[d], nc = c + DC[d];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || g[nr][nc] == '#') continue;
            int len = path.length();
            path.append(NAME[d]);                    // choose
            walk(g, nr, nc);                         // explore
            path.setLength(len);                     // unchoose
        }
        g[r][c] = '.';                               // unmark on the way back
    }

    public static void main(String[] args) {
        String[] rows = {"....", ".#..", "...."};
        R = rows.length;
        C = rows[0].length();
        char[][] g = new char[R][];
        for (int r = 0; r < R; r++) g[r] = rows[r].toCharArray();
        walk(g, 0, 0);
        System.out.println(paths.size() + " paths");
        for (String p : paths) System.out.println(p);
    }
}
