import java.io.*;
import java.util.*;

public class Main {
    // board holds R rows of letters, top row first. Change it into the final shelf.
    static void crush(char[][] board) {
        int height = board.length, width = board[0].length;
        while (true) {
            boolean[][] gone = new boolean[height][width];
            boolean found = false;
            for (int i = 0; i < height; i++) {
                for (int start = 0, j = 1; j <= width; j++) {
                    if (j < width && board[i][j] == board[i][start]) continue;
                    if (j - start >= 3 && board[i][start] != '.') {
                        found = true;  // viz: across
                        for (int t = start; t < j; t++) gone[i][t] = true;
                    }
                    start = j;
                }
            }
            for (int j = 0; j < width; j++) {
                for (int start = 0, i = 1; i <= height; i++) {
                    if (i < height && board[i][j] == board[start][j]) continue;
                    if (i - start >= 3 && board[start][j] != '.') {
                        found = true;  // viz: down
                        for (int t = start; t < i; t++) gone[t][j] = true;
                    }
                    start = i;
                }
            }
            if (!found) return;
            for (int j = 0; j < width; j++) {
                int write = height - 1;
                for (int i = height - 1; i >= 0; i--) {
                    if (!gone[i][j] && board[i][j] != '.') board[write--][j] = board[i][j];
                }
                while (write >= 0) board[write--][j] = '.';  // viz: fall
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int height = in.nextInt(), width = in.nextInt();
        char[][] board = new char[height][];
        for (int i = 0; i < height; i++) board[i] = in.next().toCharArray();
        crush(board);
        StringBuilder out = new StringBuilder();
        for (char[] row : board) out.append(row).append('\n');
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
