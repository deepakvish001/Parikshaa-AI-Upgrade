import java.io.*;
import java.util.*;

public class Main {
    static boolean followsPlan(String p, String s) {
        char[] row_of = s.toCharArray();
        int m = row_of.length, covered = 0;
        boolean[] row = new boolean[m + 1];
        row[0] = true;
        for (char c : p.toCharArray()) {
            boolean[] next = new boolean[m + 1];
            if (c == '*') {
                next[0] = row[0];
                boolean run = false;
                for (int j = 1; j <= m; j++) {
                    run = row[j - 1] || (run && j > 1 && row_of[j - 1] == row_of[j - 2]);
                    next[j] = row[j] || run;
                }
            } else {
                for (int j = 1; j <= m; j++) next[j] = row[j - 1] && (c == '?' || c == row_of[j - 1]);
            }
            row = next;
            covered = 0; for (boolean b : row) covered += b ? 1 : 0;  // viz: mark
        }
        return row[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String s = in.next();
        System.out.println(followsPlan(p, s) ? "YES" : "NO");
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
