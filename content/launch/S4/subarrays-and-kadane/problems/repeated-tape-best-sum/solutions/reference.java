import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] v = new long[n];
        long total = 0;   // the value of 1 full copy of the pattern
        for (int i = 0; i < n; i++) {
            v[i] = in.nextLong();
            total += v[i];
        }
        // Kadane on 1 copy when k = 1, else on 2 copies in a row: the best piece of 2 copies may
        // wrap from the end of one copy into the start of the next.
        int cells = (k == 1) ? n : 2 * n;
        long cur = 0, best2 = Long.MIN_VALUE;   // Long.MIN_VALUE: a piece has at least 1 strip
        for (int i = 0; i < cells; i++) {
            long x = v[i % n];
            cur = (cur > 0) ? cur + x : x;   // extend, or start fresh at this strip
            best2 = Math.max(best2, cur);   // viz: cell
        }
        long ans = best2;
        if (k >= 2 && total > 0) {
            ans = best2 + (k - 2) * total;   // viz: repeat
        }
        System.out.println(ans);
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
