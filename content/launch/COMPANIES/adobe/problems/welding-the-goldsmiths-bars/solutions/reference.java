import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest bars that can be left after welding.
    static int fewestBars(int[] grade) {
        int n = grade.length;
        int[][] can = new int[n][n];
        for (int l = n - 1; l >= 0; l--) {
            can[l][l] = 1 << grade[l];
            for (int r = l + 1; r < n; r++) {
                int got = 0;
                for (int m = l; m < r; m++) {
                    int a = can[l][m], b = can[m + 1][r];
                    got |= ((a & b) | (a & (b << 1)) | ((a << 1) & b)) << 1;
                }
                can[l][r] = got;
            }
        }
        int[] best = new int[n + 1];
        for (int l = n - 1; l >= 0; l--) {
            best[l] = n;
            for (int r = l; r < n; r++)
                if (can[l][r] != 0 && 1 + best[r + 1] < best[l]) best[l] = 1 + best[r + 1];  // viz: cut
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] grade = new int[n];
        for (int i = 0; i < n; i++) grade[i] = in.nextInt();
        System.out.println(fewestBars(grade));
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
