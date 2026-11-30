import java.io.*;
import java.util.*;

public class Main {
    // Correct but too slow: lays every carpet tile by tile. That is O(k * n * m) in the worst
    // case, about 7 * 10^9 additions for 6 * 10^4 carpets that each cover almost a 350 x 350 floor.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] floor = new int[n + 1][m + 1];
        for (int t = 0; t < k; t++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt(), v = in.nextInt();
            for (int r = r1; r <= r2; r++) {
                for (int c = c1; c <= c2; c++) floor[r][c] += v;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int r = 1; r <= n; r++) {
            for (int c = 1; c <= m; c++) {
                if (c > 1) out.append(' ');
                out.append(floor[r][c]);
            }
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
}
