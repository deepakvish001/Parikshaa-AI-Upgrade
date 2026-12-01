import java.io.*;
import java.util.*;

public class Main {
    // Splits needed so that no box has more than x pieces, stopping as soon as the total passes k.
    static long splitsNeededUpTo(long[] a, long x, long k) {
        long need = 0;
        for (long s : a) {
            need += (s - 1) / x;
            if (need > k) return need;
        }
        return need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        long biggest = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            biggest = Math.max(biggest, a[i]);
        }
        // "first true": the smallest x with splitsNeededUpTo(x) <= k
        long lo = 1, hi = biggest;
        long ans = hi;   // x = max(a) needs no split at all
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long need = splitsNeededUpTo(a, mid, k);   // viz: probe
            if (need <= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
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
