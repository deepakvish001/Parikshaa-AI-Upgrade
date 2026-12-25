import java.io.*;
import java.util.*;

public class Main {
    static final int[] ORDER = {0, 1, 3, 2};

    // which base line stands at each place, so that line `have` stands at `want`
    static int[] arrange(int size, int want, int have) {
        int[] line = new int[size];
        int other = 0;
        for (int i = 0; i < size; i++) {
            line[i] = i ^ ((want ^ have) & 1);
            if (line[i] == have) other = i;
        }
        int t = line[want];
        line[want] = line[other];
        line[other] = t;
        return line;
    }

    // r and c start at 1. Return the board as n rows of m numbers.
    static int[][] magicBoard(int n, int m, int r, int c, int x) {
        int[][] board = new int[n][m];
        if (m % 4 != 0) {
            int[][] turned = magicBoard(m, n, c, r, x);
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) board[i][j] = turned[j][i];
            return board;
        }
        int half = n * m / 2;
        boolean big = x > half;
        int far = big ? x - half - 1 : half - x;
        int col = far % m;
        col = col - col % 4 + ORDER[col % 4];
        int row = far / m * 2 + (big ? col % 2 : 1 - col % 2);
        int[] rows = arrange(n, r - 1, row);
        int[] cols = new int[m];
        for (int j = 0; j < m; j++) cols[j] = j;
        cols[c - 1] = col;
        cols[col] = c - 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                int a = rows[i], b = cols[j];
                far = a / 2 * m + b - b % 4 + ORDER[b % 4];
                board[i][j] = (a + b) % 2 == 0 ? half + far + 1 : half - far;  // viz: cell
            }
        }
        return board;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), r = in.nextInt(), c = in.nextInt(), x = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] row : magicBoard(n, m, r, c, x)) {
            for (int v : row) out.append(v).append(' ');
            out.setCharAt(out.length() - 1, '\n');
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
