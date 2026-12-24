import java.io.*;
import java.util.*;

public class Main {
    static long cheapestRemake(String a, String b, long c, long o, long e) {
        char[] s = a.toCharArray(), t = b.toCharArray();
        int m = t.length;
        final long inf = 1000000000000000000L;
        long done = 0;
        long[] row = new long[m + 1], cut = new long[m + 1];
        for (int j = 1; j <= m; j++) row[j] = o + j * e;
        for (int j = 0; j <= m; j++) cut[j] = inf;
        for (int i = 1; i <= s.length; i++) {
            long diag = row[0], stitch = inf;
            row[0] = o + i * e;
            for (int j = 1; j <= m; j++) {
                cut[j] = Math.min(cut[j] + e, row[j] + o + e);
                stitch = Math.min(stitch + e, row[j - 1] + o + e);
                long best = diag + (s[i - 1] == t[j - 1] ? 0 : c);
                diag = row[j];
                row[j] = Math.min(best, Math.min(cut[j], stitch));
            }
            done = row[m];  // viz: row
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        long c = in.nextLong(), o = in.nextLong(), e = in.nextLong();
        System.out.println(cheapestRemake(a, b, c, o, e));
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
