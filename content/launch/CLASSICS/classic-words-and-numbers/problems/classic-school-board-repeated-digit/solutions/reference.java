import java.io.*;
import java.util.*;

public class Main {
    // board has 9 strings of length 9. Return true if no group repeats a digit.
    static boolean isClean(String[] board) {
        boolean[][] rows = new boolean[9][10], cols = new boolean[9][10], boxes = new boolean[9][10];
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r].charAt(c) == '.') continue;
                int digit = board[r].charAt(c) - '0';
                int box = r / 3 * 3 + c / 3;
                if (rows[r][digit] || cols[c][digit] || boxes[box][digit]) return false;  // viz: look
                rows[r][digit] = cols[c][digit] = boxes[box][digit] = true;
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            String[] board = new String[9];
            for (int i = 0; i < 9; i++) board[i] = in.next();
            System.out.println(isClean(board) ? "YES" : "NO");
        }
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
