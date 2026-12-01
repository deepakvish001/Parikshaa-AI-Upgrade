import java.io.*;
import java.util.*;

public class Main {
    // How many pieces of length x the coils give, stopping as soon as there are k.
    static long piecesUpTo(long[] L, long x, long k) {
        long cnt = 0;
        for (long len : L) {
            cnt += len / x;
            if (cnt >= k) return cnt;
        }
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
        // "last true": the largest x with piecesUpTo(x) >= k
        long lo = 1, hi = longest;
        long ans = 0;   // stays 0 if even 1 cm pieces are too few
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = piecesUpTo(L, mid, k);   // viz: probe
            if (cnt >= k) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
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
