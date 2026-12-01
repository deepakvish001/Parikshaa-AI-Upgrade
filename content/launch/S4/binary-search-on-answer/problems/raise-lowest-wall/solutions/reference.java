import java.io.*;
import java.util.*;

public class Main {
    // Bags needed to lift every section below x up to x, stopping as soon as the total passes B.
    static long bagsNeededUpTo(long[] h, long x, long B) {
        long need = 0;
        for (long v : h) {
            if (v < x) {
                need += x - v;
                if (need > B) return need;
            }
        }
        return need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long B = in.nextLong();
        long[] h = new long[n];
        long low = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            h[i] = in.nextLong();
            low = Math.min(low, h[i]);
        }
        // "last true": the largest x with bagsNeededUpTo(x) <= B
        long lo = low, hi = low + B;   // at most 10^9 + 10^18
        long ans = low;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long need = bagsNeededUpTo(h, mid, B);   // viz: probe
            if (need <= B) {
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
