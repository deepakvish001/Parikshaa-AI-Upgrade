import java.io.*;
import java.util.*;

public class Main {
    static int[] colourOf = new int[101];
    static int[] sizeOf = new int[101];
    static int[][][] memo = new int[101][101][101];

    static int solve(int l, int r, int k) {
        if (l > r) return 0;
        if (memo[l][r][k] != 0) return memo[l][r][k];
        int total = sizeOf[l] + k;
        int best = total * total + solve(l + 1, r, 0);
        for (int m = l + 2; m <= r; m++) {
            if (colourOf[m] == colourOf[l]) best = Math.max(best, solve(l + 1, m - 1, 0) + solve(m, r, total));
        }
        memo[l][r][k] = best;  // viz: stretch
        return best;
    }

    // Return the largest total points.
    static int maxPoints(int[] colour) {
        int runs = 0;
        for (int c : colour) {
            if (runs > 0 && colourOf[runs - 1] == c) {
                sizeOf[runs - 1]++;
            } else {
                colourOf[runs] = c;
                sizeOf[runs] = 1;
                runs++;
            }
        }
        return solve(0, runs - 1, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] colour = new int[n];
        for (int i = 0; i < n; i++) colour[i] = in.nextInt();
        System.out.println(maxPoints(colour));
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
