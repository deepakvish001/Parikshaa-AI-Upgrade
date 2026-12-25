import java.io.*;
import java.util.*;

public class Main {
    // expr is like "T|F&T". Return the number of bracketings that give T, mod 1000000007.
    static int yesWays(String expr) {
        final long mod = 1000000007L;
        int n = (expr.length() + 1) / 2;
        long[][] yes = new long[n][n];
        long[][] no = new long[n][n];
        for (int i = 0; i < n; i++) {
            yes[i][i] = expr.charAt(2 * i) == 'T' ? 1 : 0;
            no[i][i] = 1 - yes[i][i];
        }
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i + len <= n; i++) {
                int j = i + len - 1;
                long totalYes = 0, totalNo = 0;
                for (int k = i; k < j; k++) {
                    long a = yes[i][k], b = no[i][k];
                    long c = yes[k + 1][j], d = no[k + 1][j];
                    long every = (a + b) * (c + d);
                    char rule = expr.charAt(2 * k + 1);
                    long good;
                    if (rule == '&') good = a * c;
                    else if (rule == '|') good = every - b * d;
                    else good = a * d + b * c;
                    totalYes = (totalYes + good % mod) % mod;  // viz: split
                    totalNo = (totalNo + (every - good) % mod) % mod;
                }
                yes[i][j] = totalYes;
                no[i][j] = totalNo;
            }
        }
        return (int) yes[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String expr = in.next();
        System.out.println(yesWays(expr));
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
