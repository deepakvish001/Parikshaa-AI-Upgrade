import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), m = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long r = in.nextLong(), c = in.nextLong();
            long d = Math.min(Math.min(r - 1, c - 1), Math.min(n - r, m - c));   // ring of (r, c); ring 0 is the outer border
            long before = 2 * d * (n + m) - 4 * d * d;   // viz: ring
            long h = n - 2 * d, w = m - 2 * d;   // ring d spans h rows and w columns
            long rr = r - d, cc = c - d;   // position inside ring d, 1-based
            long off;
            if (rr == 1) off = cc - 1;   // top side, left to right
            else if (cc == w) off = (w - 1) + (rr - 1);   // right side, top to bottom
            else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);   // bottom side, right to left
            else off = 2 * (w - 1) + (h - 1) + (h - rr);   // left side, bottom to top
            long ans = before + off + 1;
            out.append(ans).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
