import java.io.*;
import java.util.*;

public class Main {
    // Return n strings of length n, or an empty array when exactly k chiefs is impossible.
    static String[] chiefKeepers(int n, int k) {
        if (k == 2 || (k == 4 && n == 4)) return new String[0];
        String[] start = {"0"};
        int core = k;
        if (k == 4) {
            start = new String[] {"01001", "00010", "11000", "10100", "01110"};
            core = 5;
        } else if (k % 2 == 0) {
            start = new String[] {"000011", "100101", "110000", "101000", "011100", "001110"};
        }
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '0');
        int size = start.length;
        for (int i = 0; i < size; i++) start[i].getChars(0, size, board[i], 0);
        for (; size < core; size += 2) {
            int a = size, b = size + 1;
            board[a][b] = '1';
            for (int i = 0; i < size; i++) board[i][a] = board[b][i] = '1';
        }
        for (int j = size; j < n; j++)
            for (int i = 0; i < j; i++) board[i][j] = '1';  // viz: rest
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = new String(board[i]);
        return rows;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            String[] board = chiefKeepers(n, k);
            if (board.length == 0) {
                out.append("NO\n");
                continue;
            }
            out.append("YES\n");
            for (String row : board) out.append(row).append('\n');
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
