import java.io.*;
import java.util.*;

public class Main {
    static int[] throughEach(String s) {
        char[] t = s.toCharArray();
        int n = t.length;
        int[][] inside = new int[n + 1][n + 1];
        int[][] outside = new int[n + 1][n + 1];
        for (int i = n - 1; i >= 0; i--) {
            inside[i][i] = 1;
            for (int j = i + 1; j < n; j++) {
                if (t[i] == t[j]) inside[i][j] = inside[i + 1][j - 1] + 2;
                else inside[i][j] = Math.max(inside[i + 1][j], inside[i][j - 1]);
            }
        }
        for (int i = 1; i < n; i++) {
            for (int j = n - 2; j >= i; j--) {
                if (t[i - 1] == t[j + 1]) outside[i][j] = outside[i - 1][j + 1] + 1;
                else outside[i][j] = Math.max(outside[i - 1][j], outside[i][j + 1]);
            }
        }
        int[] best = new int[n];
        for (int p = 0; p < n; p++) best[p] = 2 * outside[p][p] + 1;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (t[i] != t[j]) continue;
                int total = 2 * outside[i][j] + 2 + (j > i + 1 ? inside[i + 1][j - 1] : 0);
                best[i] = Math.max(best[i], total);
                best[j] = Math.max(best[j], total);
            }
            int ready = best[i];  // viz: bead
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] best = throughEach(s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < best.length; i++) out.append(i > 0 ? " " : "").append(best[i]);
        System.out.println(out);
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
