import java.io.*;
import java.util.*;

public class Main {
    // Move every ring lane of the grid, in place.
    static void turnLanes(int[][] yard, int k) {
        int r = yard.length, c = yard[0].length;
        for (int t = 0; t < Math.min(r, c) / 2; t++) {
            int bot = r - 1 - t, right = c - 1 - t;
            int len = 2 * (bot - t + right - t);
            int[] ri = new int[len];
            int[] co = new int[len];
            int n = 0;
            for (int j = t; j < right; j++) { ri[n] = t; co[n++] = j; }
            for (int i = t; i < bot; i++) { ri[n] = i; co[n++] = right; }
            for (int j = right; j > t; j--) { ri[n] = bot; co[n++] = j; }
            for (int i = bot; i > t; i--) { ri[n] = i; co[n++] = t; }
            int s = (k % (len + 4)) % len;
            if (t % 2 == 1) s = (len - s) % len;  // viz: turn
            int[] values = new int[len];
            for (int p = 0; p < len; p++) values[p] = yard[ri[p]][co[p]];  // viz: read
            for (int p = 0; p < len; p++) {
                int q = (p + s) % len;
                yard[ri[q]][co[q]] = values[p];
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[][] yard = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) yard[i][j] = in.nextInt();
        turnLanes(yard, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) out.append(yard[i][j]).append(j + 1 < c ? ' ' : '\n');
        }
        System.out.print(out);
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
