import java.io.*;
import java.util.*;

public class Main {
    // Return a / b cut toward zero, with no * / or % .
    static int fullShares(int a, int b) {
        long left = Math.abs((long) a), part = Math.abs((long) b);
        long q = 0;
        for (int s = 31; s >= 0; s--) {
            if ((left >> s) >= part) {
                left -= part << s;
                q |= 1L << s;  // viz: take
            }
        }
        if ((a < 0) != (b < 0)) q = -q;
        return (int) Math.min(q, 2147483647L);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int a = in.nextInt();
            int b = in.nextInt();
            out.append(fullShares(a, b)).append('\n');
        }
        System.out.print(out);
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
