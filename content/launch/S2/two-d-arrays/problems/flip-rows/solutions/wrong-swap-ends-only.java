import java.io.*;
import java.util.*;

public class Main {
    static int[][] flipUpsideDown(int[][] g) {
        int n = g.length;
        int[][] f = new int[n][];
        for (int r = 0; r < n; r++) f[r] = g[n - 1 - r].clone();
        return f;
    }

    // Wrong: the mirror only swaps the first and the last column of each row. The columns in
    // between stay where they were, so it is right only when a row has at most 3 values.
    static int[][] mirrorLeftRight(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[][] mir = new int[n][];
        for (int r = 0; r < n; r++) {
            mir[r] = g[r].clone();
            int t = mir[r][0];
            mir[r][0] = mir[r][m - 1];
            mir[r][m - 1] = t;
        }
        return mir;
    }

    static void printGrid(int[][] a, StringBuilder out) {
        for (int[] row : a) {
            for (int c = 0; c < row.length; c++) {
                if (c > 0) out.append(' ');
                out.append(row[c]);
            }
            out.append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++) {
            st = new StringTokenizer(br.readLine());
            for (int c = 0; c < m; c++) g[r][c] = Integer.parseInt(st.nextToken());
        }
        StringBuilder out = new StringBuilder();
        printGrid(flipUpsideDown(g), out);
        printGrid(mirrorLeftRight(g), out);
        System.out.print(out);
    }
}
