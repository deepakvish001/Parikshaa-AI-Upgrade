import java.io.*;
import java.util.*;

public class Main {
    // How many cells of the turned stencil differ from the picture.
    static int countDiff(char[][] cur, char[][] want) {
        int n = cur.length, diff = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (cur[i][j] != want[i][j]) diff++;
        return diff;
    }

    // In place: transpose, then reverse each row. That is 1 clockwise quarter turn.
    static void rotateClockwise(char[][] g) {
        int n = g.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) {
                char t = g[i][j];
                g[i][j] = g[j][i];
                g[j][i] = t;
            }
        for (char[] row : g)
            for (int l = 0, r = n - 1; l < r; l++, r--) {
                char t = row[l];
                row[l] = row[r];
                row[r] = t;
            }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[][] cur = new char[n][];
        char[][] want = new char[n][];
        for (int i = 0; i < n; i++) cur[i] = in.next().toCharArray();
        for (int i = 0; i < n; i++) want[i] = in.next().toCharArray();
        int ans = -1;
        // Try 0, 90, 180, 270 in this order, so the first match is the smallest turn.
        for (int step = 0; step < 4; step++) {
            int deg = 90 * step;
            int diff = countDiff(cur, want);  // viz: check
            if (diff == 0) {
                ans = deg;
                break;
            }
            rotateClockwise(cur);  // viz: turn
        }
        System.out.println(ans);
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
