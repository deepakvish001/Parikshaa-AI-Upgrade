import java.io.*;
import java.util.*;

public class Main {
    // Bug: runs plain Kadane on the shops 1..n as a straight line. A block that passes from
    // shop n to shop 1 is never tried, so a ring whose best block wraps gets a smaller answer.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cur = in.nextLong();
        long best = cur;
        for (int i = 1; i < n; i++) {
            long x = in.nextLong();
            cur = Math.max(x, cur + x);
            best = Math.max(best, cur);
        }
        System.out.println(best);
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
