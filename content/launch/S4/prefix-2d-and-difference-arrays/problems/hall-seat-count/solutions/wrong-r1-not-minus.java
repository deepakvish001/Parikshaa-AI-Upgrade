import java.io.*;
import java.util.*;

// Mistake: cuts "everything above the block" as P[r1][...] instead of P[r1 - 1][...].
// That also cuts row r1, which is inside the block, so its free seats are lost.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] P = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            String row = in.next();
            for (int j = 1; j <= m; j++) {
                int seat = row.charAt(j - 1) == '.' ? 1 : 0;
                P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
            }
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            out.append(P[r2][c2] - P[r1][c2] - P[r2][c1 - 1] + P[r1][c1 - 1]).append('\n');
        }
        System.out.print(out);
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
