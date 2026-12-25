import java.io.*;
import java.util.*;

public class Main {
    // board[r][c], row 0 is the top. Return the fewest throws, or -1.
    static int minThrows(int n, int[][] board) {
        int last = n * n;
        int[] throwsTo = new int[last + 1];
        Arrays.fill(throwsTo, -1);
        throwsTo[1] = 0;
        int[] order = new int[last];
        order[0] = 1;
        int count = 1;
        for (int at = 0; at < count; at++) {
            int square = order[at];
            for (int step = square + 1; step <= square + 6 && step <= last; step++) {
                int row = (step - 1) / n, col = (step - 1) % n;
                if (row % 2 == 1) col = n - 1 - col;
                int jump = board[n - 1 - row][col];
                int to = jump == -1 ? step : jump;
                if (throwsTo[to] == -1) {
                    throwsTo[to] = throwsTo[square] + 1;  // viz: reach
                    order[count++] = to;
                }
            }
        }
        return throwsTo[last];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] board = new int[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) board[r][c] = in.nextInt();
        System.out.println(minThrows(n, board));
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
