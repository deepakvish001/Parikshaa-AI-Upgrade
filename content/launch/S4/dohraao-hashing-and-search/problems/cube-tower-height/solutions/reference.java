import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            long n = in.nextLong();
            // The answer k is at most n and below 2 * 10^6, so the search range is 1..min(n, 2 * 10^6).
            long lo = 1, hi = Math.min(n, 2000000L);
            long ans = 0;  // the largest k found so far that fits
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                // 1^3 + ... + mid^3 = t * t with t = 1 + ... + mid. Test t * t <= n as t <= n / t,
                // so no number above 10^18 is ever formed (t is at most about 2 * 10^12).
                long t = mid * (mid + 1) / 2;
                if (t <= n / t) {
                    ans = mid;  // viz: fits
                    lo = mid + 1;  // mid fits: remember it and look for a taller tower
                } else {
                    hi = mid - 1;  // viz: too-big
                }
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
