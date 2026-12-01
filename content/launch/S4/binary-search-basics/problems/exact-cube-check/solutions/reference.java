import java.io.*;
import java.util.*;

public class Main {
    static final long LIMIT = 1000000L;  // 10^6 cubed is 10^18, the largest |x|

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            long s = x < 0 ? -x : x;  // (-r)^3 = -(r^3): search the root of |x|, put the sign back
            // Find the first r with r * r * r >= s.
            // Invariant: every r < lo has r^3 < s, every r >= hi has r^3 >= s.
            // hi = min(s, 10^6) already has hi^3 >= s, and it keeps mid^3 at most 10^18.
            long lo = 0, hi = Math.min(s, LIMIT);
            while (lo < hi) {
                long mid = lo + (hi - lo) / 2;  // viz: probe
                if (mid * mid * mid >= s) hi = mid;
                else lo = mid + 1;
            }
            long r = lo;
            String ans;
            if (r * r * r == s) ans = Long.toString(x < 0 ? -r : r);
            else ans = "NO";
            out.append(ans).append('\n');  // viz: answer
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
