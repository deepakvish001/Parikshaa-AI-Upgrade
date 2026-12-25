import java.io.*;
import java.util.*;

public class Main {
    // board holds n strings of . and #. Return the number of trap squares.
    static int trappedSquares(String[] board) {
        int n = board.length, m = board[0].length();
        boolean[] open = new boolean[n * m];
        int[] todo = new int[n * m];
        int top = 0;
        for (int v = 0; v < n * m; v++) {
            int r = v / m, c = v % m;
            open[v] = board[r].charAt(c) == '.';
            if (open[v] && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) {
                open[v] = false;
                todo[top++] = v;
            }
        }
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        while (top > 0) {
            int v = todo[--top];  // viz: reach
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && open[a * m + b]) {
                    open[a * m + b] = false;
                    todo[top++] = a * m + b;
                }
            }
        }
        int traps = 0;
        for (boolean left : open) if (left) traps++;
        return traps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] board = new String[n];
        for (int i = 0; i < n; i++) board[i] = in.next();
        System.out.println(trappedSquares(board));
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
