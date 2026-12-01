import java.io.*;
import java.util.*;

public class Main {
    // Wrong: takes the last row as g[n] and the last column as g[...][m]. The rows are numbered 0 to n - 1
    // and the columns 0 to m - 1, so g[0][m] throws ArrayIndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            long[][] g = new long[n][m];
            for (int r = 0; r < n; r++)
                for (int c = 0; c < m; c++) g[r][c] = in.nextLong();
            long sum = g[0][0];
            if (m > 1) sum += g[0][m];
            if (n > 1) sum += g[n][0];
            if (n > 1 && m > 1) sum += g[n][m];
            out.append(sum).append('\n');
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
