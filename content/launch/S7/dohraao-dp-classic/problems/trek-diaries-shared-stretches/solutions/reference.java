import java.io.*;
import java.util.*;

public class Main {
    static int longestShared(int k, String a, String b) {
        int n = a.length(), m = b.length();
        int[][] best = new int[n + 1][m + 1], run = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                int top = Math.max(best[i - 1][j], best[i][j - 1]);
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    run[i][j] = run[i - 1][j - 1] + 1;
                    for (int s = k; s <= Math.min(run[i][j], 2 * k - 1); s++) top = Math.max(top, best[i - s][j - s] + s);
                }
                best[i][j] = top;  // viz: letter
            }
        }
        return best[n][m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String a = in.next(), b = in.next();
        System.out.println(longestShared(k, a, b));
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
