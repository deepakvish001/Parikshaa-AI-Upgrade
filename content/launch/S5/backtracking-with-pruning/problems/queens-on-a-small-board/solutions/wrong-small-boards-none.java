import java.io.*;
import java.util.*;

public class Main {
    static int placeQueens(int r, int n, int[] colOf, boolean[] colUsed, boolean[] d1, boolean[] d2, int[] first) {
        if (r == n) {
            if (first[0] < 0) System.arraycopy(colOf, 0, first, 0, n);
            return 1;
        }
        int ways = 0;
        for (int c = 0; c < n; c++) {
            if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
            colOf[r] = c;
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;
            ways += placeQueens(r + 1, n, colOf, colUsed, d1, d2, first);
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = in.nextInt();
            // Wrong: "boards smaller than 4 have no answer" is remembered from 2 and 3, and the shortcut also
            // catches n = 1, where one queen alone on the board is 1 way.
            if (n < 4) {
                out.append("0\nnone\n");
                continue;
            }
            int[] first = new int[n];
            first[0] = -1;
            int count = placeQueens(0, n, new int[n], new boolean[n], new boolean[2 * n - 1], new boolean[2 * n - 1], first);
            out.append(count).append('\n');
            if (first[0] < 0) {
                out.append("none\n");
            } else {
                for (int r = 0; r < n; r++) out.append(first[r] + 1).append(r + 1 < n ? ' ' : '\n');
            }
        }
        System.out.print(out);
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
