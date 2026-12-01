import java.io.*;
import java.util.*;

public class Main {
    static final long LIMIT = 1000000000L;  // 10^9 * 10^9 = 10^18, the largest x

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            // The course template, "last true" form: the largest r in [lo, hi] with r * r <= x.
            // The answer is never above min(x, 10^9), and that bound keeps mid * mid at most 10^18.
            long lo = 0, hi = Math.min(x, LIMIT), r = 0;  // r = 0 always fits
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;  // viz: probe
                if (mid * mid <= x) { r = mid; lo = mid + 1; }  // mid fits; a bigger side can only be right
                else hi = mid - 1;
            }
            out.append(r).append('\n');  // viz: answer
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
