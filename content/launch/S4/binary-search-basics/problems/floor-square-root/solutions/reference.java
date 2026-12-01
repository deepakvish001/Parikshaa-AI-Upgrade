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
            // Find the first r whose square is bigger than x; the answer is the r just before it.
            // Invariant: every r < lo has r * r <= x, every r >= hi has r * r > x.
            // hi = min(x, 10^9) + 1 is surely too big, and it keeps mid * mid at most 10^18.
            long lo = 0, hi = Math.min(x, LIMIT) + 1;
            while (lo < hi) {
                long mid = lo + (hi - lo) / 2;  // viz: probe
                if (mid * mid > x) hi = mid;
                else lo = mid + 1;
            }
            long r = lo - 1;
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
