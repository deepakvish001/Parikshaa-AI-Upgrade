import java.io.*;
import java.util.*;

public class Main {
    static int longestShared(String a, String b) {
        int m = b.length();
        int[][] prev = new int[m + 1][5], cur = new int[m + 1][5];
        for (int i = 0; i < a.length(); i++) {
            int g = a.charAt(i) - 'A';
            for (int j = 1; j <= m; j++) {
                for (int c = 0; c < 5; c++) cur[j][c] = Math.max(prev[j][c], cur[j - 1][c]);
                if (a.charAt(i) == b.charAt(j - 1)) {
                    int old = 0;
                    for (int c = 0; c < 5; c++)
                        if (c != g) old = Math.max(old, prev[j - 1][c]);
                    cur[j][g] = Math.max(cur[j][g], old + 1);  // viz: match
                }
            }
            int[][] swap = prev;
            prev = cur;
            cur = swap;
        }
        int best = 0;
        for (int value : prev[m]) best = Math.max(best, value);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next(), b = in.next();
        System.out.println(longestShared(a, b));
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
