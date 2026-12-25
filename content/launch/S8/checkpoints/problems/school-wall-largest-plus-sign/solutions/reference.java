import java.io.*;
import java.util.*;

public class Main {
    // wall[i] is row i. Return {tiles, row, column}, rows and columns from 1.
    static int[] biggestPlus(String[] wall) {
        int r = wall.length, c = wall[0].length();
        int[][] size = new int[r][c];
        for (int i = 0; i < r; i++) {
            int run = 0;
            for (int j = 0; j < c; j++) {
                run = wall[i].charAt(j) == '.' ? run + 1 : 0;
                size[i][j] = run;
            }
            run = 0;
            for (int j = c - 1; j >= 0; j--) {
                run = wall[i].charAt(j) == '.' ? run + 1 : 0;
                size[i][j] = Math.min(size[i][j], run);
            }
        }
        for (int j = 0; j < c; j++) {
            int run = 0;
            for (int i = 0; i < r; i++) {
                run = wall[i].charAt(j) == '.' ? run + 1 : 0;
                size[i][j] = Math.min(size[i][j], run);
            }
            run = 0;
            for (int i = r - 1; i >= 0; i--) {
                run = wall[i].charAt(j) == '.' ? run + 1 : 0;
                size[i][j] = Math.min(size[i][j], run);
            }
        }
        int best = 0, row = 0, col = 0;
        for (int i = 0; i < r; i++) {
            int at = 0;
            for (int j = 1; j < c; j++)
                if (size[i][j] > size[i][at]) at = j;
            if (size[i][at] > best) {  // viz: row
                best = size[i][at];
                row = i + 1;
                col = at + 1;
            }
        }
        return new int[] {best > 0 ? 4 * best - 3 : 0, row, col};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] wall = new String[r];
        for (int i = 0; i < r; i++) wall[i] = in.next();
        int[] a = biggestPlus(wall);
        System.out.println(a[0] + " " + a[1] + " " + a[2]);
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
