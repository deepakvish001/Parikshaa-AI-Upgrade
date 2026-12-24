import java.io.*;
import java.util.*;

public class Main {
    static long shelfCost(String s, String t, long p, long q, long w) {
        int n = s.length(), m = t.length();
        long[] older = new long[m + 1], last = new long[m + 1], row = new long[m + 1];
        for (int j = 0; j <= m; j++) last[j] = j * p;
        for (int i = 1; i <= n; i++) {
            row[0] = i * q;
            for (int j = 1; j <= m; j++) {
                long best = Math.min(last[j] + q, row[j - 1] + p);
                if (s.charAt(i - 1) == t.charAt(j - 1)) best = Math.min(best, last[j - 1]);
                if (i > 1 && j > 1 && s.charAt(i - 1) == t.charAt(j - 2) && s.charAt(i - 2) == t.charAt(j - 1))
                    best = Math.min(best, older[j - 2] + w);
                row[j] = best;
            }
            long[] spare = older;
            older = last;
            last = row;  // viz: row
            row = spare;
        }
        return last[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next(), t = in.next();
        long p = in.nextLong(), q = in.nextLong(), w = in.nextLong();
        System.out.println(shelfCost(s, t, p, q, w));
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
