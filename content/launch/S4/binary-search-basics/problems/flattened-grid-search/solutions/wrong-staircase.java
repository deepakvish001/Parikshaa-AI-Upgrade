import java.io.*;
import java.util.*;

public class Main {
    // Too slow here: the staircase walk from the top-right corner (left when the code is too big, down when
    // it is too small). It is O(n + m) per question, fine for a square rack, but on a 1 x 80000 rack every
    // missing small code walks all 80000 slots: about 1.6 * 10^10 steps for 2 * 10^5 questions.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[][] g = new long[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int r = 0, c = m - 1;
            boolean found = false;
            while (r < n && c >= 0) {
                if (g[r][c] == x) {
                    found = true;
                    break;
                }
                if (g[r][c] > x) c--;
                else r++;
            }
            if (found) out.append(r + 1).append(' ').append(c + 1);
            else out.append("-1");
            out.append('\n');
        }
        System.out.print(out);
    }
}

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
