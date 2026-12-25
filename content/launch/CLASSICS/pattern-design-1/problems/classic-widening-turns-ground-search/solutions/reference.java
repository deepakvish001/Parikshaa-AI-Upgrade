import java.io.*;
import java.util.*;

public class Main {
    // Return the tiles as {row, column} pairs, rows and columns from 1.
    static int[][] searchOrder(int r, int c, int sr, int sc) {
        int total = r * c, found = 0;
        int[][] out = new int[total][];
        out[found++] = new int[] {sr, sc};
        int[] dr = {0, 1, 0, -1};
        int[] dc = {1, 0, -1, 0};
        int i = sr, j = sc, d = 0, len = 1;
        while (found < total) {
            int di = dr[d % 4], dj = dc[d % 4];  // viz: leg
            if (di == 0) {
                if (i >= 1 && i <= r) {
                    if (dj == 1) {
                        for (int y = Math.max(j + 1, 1); y <= Math.min(j + len, c); y++) out[found++] = new int[] {i, y};
                    } else {
                        for (int y = Math.min(j - 1, c); y >= Math.max(j - len, 1); y--) out[found++] = new int[] {i, y};
                    }
                }
            } else if (j >= 1 && j <= c) {
                if (di == 1) {
                    for (int x = Math.max(i + 1, 1); x <= Math.min(i + len, r); x++) out[found++] = new int[] {x, j};
                } else {
                    for (int x = Math.min(i - 1, r); x >= Math.max(i - len, 1); x--) out[found++] = new int[] {x, j};
                }
            }
            i += di * len;
            j += dj * len;
            d++;
            if (d % 2 == 0) len++;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), sr = in.nextInt(), sc = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int[] tile : searchOrder(r, c, sr, sc)) sb.append(tile[0]).append(' ').append(tile[1]).append('\n');
        System.out.print(sb);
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
