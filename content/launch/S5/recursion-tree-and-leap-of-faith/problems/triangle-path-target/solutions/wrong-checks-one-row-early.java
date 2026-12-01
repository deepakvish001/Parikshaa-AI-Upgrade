import java.io.*;
import java.util.*;

public class Main {
    static int[][] tri;
    static int lastRow;

    // Wrong: at the bottom row it checks need == 0 before taking away the bottom number, as if
    // the path had already ended one row up. The last row's value is never counted.
    static long ways(int row, int col, int need) {
        if (row == lastRow) return need == 0 ? 1 : 0;
        int leftOver = need - tri[row][col];
        return ways(row + 1, col, leftOver) + ways(row + 1, col + 1, leftOver);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt();
            int s = in.nextInt();
            tri = new int[r][];
            for (int i = 0; i < r; i++) {
                tri[i] = new int[i + 1];
                for (int j = 0; j <= i; j++) tri[i][j] = in.nextInt();
            }
            lastRow = r - 1;
            out.append(ways(0, 0, s)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
