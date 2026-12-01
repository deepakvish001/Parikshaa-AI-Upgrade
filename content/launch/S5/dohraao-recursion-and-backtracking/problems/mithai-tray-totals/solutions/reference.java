import java.io.*;
import java.util.*;

public class Main {
    static int r, c;
    static int[] rowNeed, colNeed, rowSum, colSum;

    static int fill(int cell) {
        // Slots 0..cell-1 (row by row) are filled. Count the ways to fill the rest.
        if (cell == r * c) {
            int done = 1;  // viz: done
            return done;
        }
        int i = cell / c, j = cell % c;
        int kr = c - 1 - j;  // empty slots left in row i after this one
        int kc = r - 1 - i;  // empty slots left in column j after this one
        // The rest of the row holds between kr and 9 * kr pieces, so this slot needs
        // rowNeed - rowSum - 9 * kr <= d <= rowNeed - rowSum - kr; the same for the column.
        int lo = Math.max(1, Math.max(rowNeed[i] - rowSum[i] - 9 * kr, colNeed[j] - colSum[j] - 9 * kc));
        int hi = Math.min(9, Math.min(rowNeed[i] - rowSum[i] - kr, colNeed[j] - colSum[j] - kc));
        int total = 0;
        for (int d = lo; d <= hi; d++) {
            rowSum[i] += d;
            colSum[j] += d;  // viz: place
            total += fill(cell + 1);
            rowSum[i] -= d;
            colSum[j] -= d;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        r = in.nextInt();
        c = in.nextInt();
        rowNeed = new int[r];
        colNeed = new int[c];
        for (int i = 0; i < r; i++) rowNeed[i] = in.nextInt();
        for (int j = 0; j < c; j++) colNeed[j] = in.nextInt();
        rowSum = new int[r];
        colSum = new int[c];
        System.out.println(fill(0));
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
