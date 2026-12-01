import java.io.*;
import java.util.*;

public class Main {
    // Bug: counts the pieces in an int with no cap. For short lengths the count passes 2^31 - 1
    // (it reaches about 7 * 10^13), wraps around, and the check says "too few" when it is enough.
    static int pieces(long[] L, long x) {
        int cnt = 0;
        for (long len : L) cnt += (int) (len / x);
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] L = new long[n];
        long longest = 0;
        for (int i = 0; i < n; i++) {
            L[i] = in.nextLong();
            longest = Math.max(longest, L[i]);
        }
        long lo = 1, hi = longest, ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (pieces(L, mid) >= k) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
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
