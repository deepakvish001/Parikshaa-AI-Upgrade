import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        // One sweep over the grid fills both kinds of totals. Box 0 is unused: rows are 1..n, columns 1..m.
        long[] rowTotal = new long[n + 1];
        long[] colTotal = new long[m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                long x = in.nextLong();
                rowTotal[i] += x;
                colTotal[j] += x;  // viz: add
            }
        }
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            int idx = in.nextInt();
            // Every query is now one lookup in a saved total.
            long answer = kind.equals("R") ? rowTotal[idx] : colTotal[idx];
            out.append(answer).append('\n');  // viz: answer
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
