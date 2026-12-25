import java.io.*;
import java.util.*;

public class Main {
    static int number = 0;
    static void fill(int[][] board, int top, int left, int size, int holeRow, int holeCol) {
        if (size == 1) return;
        int mine = ++number;  // viz: piece
        int half = size / 2;
        for (int down = 0; down < 2; down++) {
            for (int across = 0; across < 2; across++) {
                int qTop = top + down * half, qLeft = left + across * half;
                if (holeRow >= qTop && holeRow < qTop + half && holeCol >= qLeft && holeCol < qLeft + half) {
                    fill(board, qTop, qLeft, half, holeRow, holeCol);
                } else {
                    int row = top + half - 1 + down, col = left + half - 1 + across;
                    board[row][col] = mine;
                    fill(board, qTop, qLeft, half, row, col);
                }
            }
        }
    }

    // Return the floor as 2^k rows; r and c start at 1.
    static int[][] paveFloor(int k, int r, int c) {
        int side = 1 << k;
        int[][] board = new int[side][side];
        fill(board, 0, 0, side, r - 1, c - 1);
        return board;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), r = in.nextInt(), c = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] row : paveFloor(k, r, c)) {
            for (int i = 0; i < row.length; i++) {
                if (i > 0) out.append(' ');
                out.append(row[i]);
            }
            out.append('\n');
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
