import java.io.*;
import java.util.*;

public class Main {
    // Wrong: prints the box row best, which starts at 0, and forgets the + 1 that turns it into
    // the row number from the story.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < m; c++) {
            int best = 0;
            for (int r = 1; r < n; r++)
                if (g[r][c] > g[best][c]) best = r;
            if (c > 0) out.append(' ');
            out.append(best);
        }
        System.out.println(out);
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
