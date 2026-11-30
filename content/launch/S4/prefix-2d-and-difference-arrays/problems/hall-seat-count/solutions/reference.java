import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        String[] hall = new String[n];
        for (int i = 0; i < n; i++) hall[i] = in.next();  // hall[i - 1].charAt(j - 1) is row i, column j
        // P[i][j] = the free seats in rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
        // At most 10^6 seats, so int is enough here.
        int[][] P = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                int seat = hall[i - 1].charAt(j - 1) == '.' ? 1 : 0;  // count the free seats, not the taken ones
                P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];  // viz: build
            }
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            // Everything up to (r2, c2), minus the rows before r1, minus the columns before c1,
            // plus the corner before both, which was taken away twice.
            int free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];  // viz: query
            out.append(free).append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You call in.next() for a word, in.nextInt() / in.nextLong() for a number.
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
