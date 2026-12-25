import java.io.*;
import java.util.*;

public class Main {
    // Return the rows of the board after all the changes, top to bottom.
    static String[] finalBoard(String[] board, char[] kind, int[] x, int[] y) {
        int[] rows = new int[board.length];
        int[] cols = new int[board[0].length()];
        for (int i = 0; i < rows.length; i++) rows[i] = i;
        for (int j = 0; j < cols.length; j++) cols[j] = j;
        boolean rowsBack = false, colsBack = false, swapped = false;
        for (int k = 0; k < kind.length; k++) {
            if (kind[k] == 'T') {
                int[] keep = rows;
                rows = cols;
                cols = keep;
                boolean old = rowsBack;
                rowsBack = colsBack;
                colsBack = !old;
                swapped = !swapped;  // viz: turn
            } else {
                int[] line = kind[k] == 'R' ? rows : cols;
                boolean back = kind[k] == 'R' ? rowsBack : colsBack;
                int i = x[k] - 1, j = y[k] - 1;
                if (back) {
                    i = line.length - 1 - i;
                    j = line.length - 1 - j;
                }
                int t = line[i];
                line[i] = line[j];
                line[j] = t;  // viz: swap
            }
        }
        String[] answer = new String[rows.length];
        char[] row = new char[cols.length];
        for (int i = 0; i < rows.length; i++) {
            int a = rows[rowsBack ? rows.length - 1 - i : i];
            for (int j = 0; j < cols.length; j++) {
                int b = cols[colsBack ? cols.length - 1 - j : j];
                row[j] = swapped ? board[b].charAt(a) : board[a].charAt(b);
            }
            answer[i] = new String(row);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        int q = in.nextInt();
        String[] board = new String[r];
        for (int i = 0; i < r; i++) board[i] = in.next();
        char[] kind = new char[q];
        int[] x = new int[q];
        int[] y = new int[q];
        for (int k = 0; k < q; k++) {
            kind[k] = in.next().charAt(0);
            if (kind[k] != 'T') {
                x[k] = in.nextInt();
                y[k] = in.nextInt();
            }
        }
        StringBuilder out = new StringBuilder();
        for (String row : finalBoard(board, kind, x, y)) out.append(row).append('\n');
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
