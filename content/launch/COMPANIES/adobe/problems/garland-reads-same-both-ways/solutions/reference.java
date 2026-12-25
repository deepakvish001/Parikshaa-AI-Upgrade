import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest beads to pull out, or -1.
    static int fewestPulls(String s) {
        int n = s.length();
        int[][] g = new int[n][n];
        for (int l = n - 1; l >= 0; l--) {
            g[l][l] = 1;  // viz: one
            for (int r = l + 1; r < n; r++) {
                if (s.charAt(l) != s.charAt(r)) continue;
                int best = r - l <= 2 ? 2 : 0;
                for (int i = l + 1; i <= l + 2; i++)
                    for (int j = r - 2; j <= r - 1; j++)
                        if (i <= j && g[i][j] > 0 && g[i][j] + 2 > best) best = g[i][j] + 2;
                g[l][r] = best;  // viz: pair
            }
        }
        int kept = 0;
        for (int l = 0; l <= 1; l++)
            for (int r = n - 2; r <= n - 1; r++)
                if (r >= 0 && l <= r && g[l][r] > kept) kept = g[l][r];
        return kept > 0 ? n - kept : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(fewestPulls(s));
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
