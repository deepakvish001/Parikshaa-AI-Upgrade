import java.io.*;
import java.util.*;

public class Main {
    // Return the board after the tap on (r, c). Change the given rows and return them.
    static char[][] openCell(char[][] board, int r, int c) {
        if (board[r][c] == '*') {
            board[r][c] = 'X';
            return board;
        }
        int rows = board.length, cols = board[0].length;
        boolean[] listed = new boolean[rows * cols];
        int[] todo = new int[rows * cols];
        int top = 0;
        listed[r * cols + c] = true;
        todo[top++] = r * cols + c;
        while (top > 0) {
            int cell = todo[--top];  // viz: open
            int i = cell / cols, j = cell % cols, crackers = 0;
            for (int a = i - 1; a <= i + 1; a++)
                for (int b = j - 1; b <= j + 1; b++)
                    if (a >= 0 && a < rows && b >= 0 && b < cols && board[a][b] == '*') crackers++;
            board[i][j] = (char) ('0' + crackers);
            if (crackers != 0) continue;
            for (int a = i - 1; a <= i + 1; a++) {
                for (int b = j - 1; b <= j + 1; b++) {
                    if (a >= 0 && a < rows && b >= 0 && b < cols && !listed[a * cols + b]) {
                        listed[a * cols + b] = true;
                        todo[top++] = a * cols + b;
                    }
                }
            }
        }
        return board;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        char[][] board = new char[rows][];
        for (int i = 0; i < rows; i++) board[i] = in.next().toCharArray();
        int r = in.nextInt(), c = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (char[] line : openCell(board, r, c)) out.append(line).append('\n');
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
