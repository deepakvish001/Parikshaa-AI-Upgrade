import java.io.*;
import java.util.*;

public class Main {
    static int bestRibbons(String t, int[] v, int k) {
        int n = t.length();
        // best[i][j][c]: most joy from guests i .. j-1 with exactly c ribbons
        int[][][] best = new int[n + 1][n + 1][1];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 1; j <= n; j++) {
                int top = Math.min(k, (j - i) / 2);
                int[] row = new int[top + 1];
                Arrays.fill(row, -1);
                for (int c = 0; c < best[i + 1][j].length; c++) row[c] = best[i + 1][j][c];
                for (int m = i + 1; m < j; m++) {
                    if (t.charAt(i) == t.charAt(m)) continue;
                    int[] in = best[i + 1][m];
                    int[] out = best[m + 1][j];
                    for (int a = 0; a < in.length; a++)
                        for (int b = 0; b < out.length && a + b + 1 <= top; b++)
                            if (in[a] >= 0 && out[b] >= 0) row[a + b + 1] = Math.max(row[a + b + 1], v[i] * v[m] + in[a] + out[b]);
                }
                best[i][j] = row;  // viz: range
            }
        }
        return k < best[0][n].length ? best[0][n][k] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String t = in.next();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestRibbons(t, v, k));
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
