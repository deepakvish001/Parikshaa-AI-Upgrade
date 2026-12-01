import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps n, m, r, c and d in int. An offset on the outer ring can reach 4 * 10^9, and
    // 2 * d * (n + m) is computed in int before it is stored in the long, so both wrap around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int r = in.nextInt(), c = in.nextInt();
            int d = Math.min(Math.min(r - 1, c - 1), Math.min(n - r, m - c));
            long before = 2 * d * (n + m) - 4 * d * d;
            int h = n - 2 * d, w = m - 2 * d;
            int rr = r - d, cc = c - d;
            long off;
            if (rr == 1) off = cc - 1;
            else if (cc == w) off = (w - 1) + (rr - 1);
            else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
            else off = 2 * (w - 1) + (h - 1) + (h - rr);
            out.append(before + off + 1).append('\n');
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
