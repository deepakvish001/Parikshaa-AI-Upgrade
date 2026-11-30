import java.io.*;
import java.util.*;

public class Main {
    // Bug: runs the prefix sum and the count over the whole array, spare row and column included.
    // Those extra cells always end at 0 sheets, so when t = 0 they are counted as yard cells.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), t = in.nextInt();
        int[][] D = new int[n + 2][m + 2];
        for (int s = 0; s < k; s++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            D[r1][c1] += 1;
            D[r1][c2 + 1] -= 1;
            D[r2 + 1][c1] -= 1;
            D[r2 + 1][c2 + 1] += 1;
        }
        long exact = 0, covered = 0;
        for (int i = 1; i <= n + 1; i++) {
            for (int j = 1; j <= m + 1; j++) {
                D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
                if (D[i][j] == t) exact++;
                if (D[i][j] > 0) covered++;
            }
        }
        System.out.println(exact + " " + covered);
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
}
