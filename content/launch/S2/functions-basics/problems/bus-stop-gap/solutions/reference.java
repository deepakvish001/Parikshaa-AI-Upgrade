import java.io.*;
import java.util.*;

public class Main {
    // Distance between markers x and y: the bigger one minus the smaller one, so it is never
    // negative. x and y are long, so a gap of 4 * 10^9 does not overflow.
    static long absDiff(long x, long y) {
        long d;
        if (x > y) {
            d = x - y;  // viz: x-bigger
        } else {
            d = y - x;  // viz: y-bigger
        }
        return d;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = in.nextLong(), y = in.nextLong();
            long gap = absDiff(x, y);  // viz: gap
            out.append(gap).append('\n');  // viz: print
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
