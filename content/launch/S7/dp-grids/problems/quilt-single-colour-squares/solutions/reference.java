import java.io.*;
import java.util.*;

public class Main {
    // quilt[i] is row i as a string. Return the number of plain square pieces.
    static long countSquares(String[] quilt) {
        int m = quilt[0].length();
        long total = 0;
        int[] above = new int[m];
        int[] side = new int[m];
        for (int i = 0; i < quilt.length; i++) {
            for (int j = 0; j < m; j++) {
                char colour = quilt[i].charAt(j);
                side[j] = 1;
                if (i > 0 && j > 0 && quilt[i].charAt(j - 1) == colour && quilt[i - 1].charAt(j) == colour && quilt[i - 1].charAt(j - 1) == colour)
                    side[j] = 1 + Math.min(side[j - 1], Math.min(above[j], above[j - 1]));
                total += side[j];  // viz: patch
            }
            above = side.clone();
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] quilt = new String[n];
        for (int i = 0; i < n; i++) quilt[i] = in.next();
        System.out.println(countSquares(quilt));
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
