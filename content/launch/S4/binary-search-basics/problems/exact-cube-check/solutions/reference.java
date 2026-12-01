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
            // The course search template on r: r^3 grows with r, so search r in [0, min(s, 10^6)]
            // for r^3 == s exactly. If the root exists, it is in this range; the bound keeps mid^3 <= 10^18.
            long lo = 0, hi = Math.min(s, LIMIT);
            String ans = "NO";
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;  // viz: probe
                long cube = mid * mid * mid;
                if (cube == s) { ans = Long.toString(x < 0 ? -mid : mid); break; }  // found: put the sign back
                if (cube < s) lo = mid + 1;
                else hi = mid - 1;
            }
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
