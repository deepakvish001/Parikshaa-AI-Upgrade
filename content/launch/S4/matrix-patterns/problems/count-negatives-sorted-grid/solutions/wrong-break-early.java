import java.io.*;
import java.util.*;

// Mistake: uses only that each row is sorted. It counts the negatives at the right end of each
// row, from the top, and stops at the first row that has none, as if the rows below had none
// either. But the columns fall downwards, so the rows below have MORE negatives, not fewer.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            int inRow = 0;
            for (int j = m - 1; j >= 0 && g[i][j] < 0; j--) inRow++;
            if (inRow == 0) break;
            count += inRow;
        }
        System.out.println(count);
    }
}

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
