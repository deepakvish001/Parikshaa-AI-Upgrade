import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] w = new long[n], t = new long[n];   // dish i is bit i of a mask
        for (int i = 0; i < n; i++) {
            w[i] = in.nextLong();
            t[i] = in.nextLong();
        }
        int full = 1 << n;
        // wsum[mask], tsum[mask]: total weight and taste of the dishes in mask.
        // mask = rest + its lowest dish, and rest < mask is already done.
        long[] wsum = new long[full], tsum = new long[full];
        for (int mask = 1; mask < full; mask++) {
            int low = mask & -mask;
            int i = Integer.numberOfTrailingZeros(low);
            int rest = mask ^ low;
            wsum[mask] = wsum[rest] + w[i];
            tsum[mask] = tsum[rest] + t[i];   // viz: build
        }
        // Sort the packs by weight. A weight is below 2^35 and a mask below 2^20, so
        // (weight << 20) | mask fits in a long and sorts as the weight, then the mask.
        long[] key = new long[full];
        for (int m = 0; m < full; m++) key[m] = (wsum[m] << 20) | m;
        Arrays.sort(key);
        // Walk the packs from light to heavy and keep a pack only when its taste beats
        // every lighter pack: the best taste so far, a prefix maximum.
        long[] ws = new long[full + 1], bs = new long[full + 1];
        int len = 1;   // ws[0] = bs[0] = 0: the empty pack first
        for (int j = 0; j < full; j++) {
            int m = (int) (key[j] & (full - 1));
            if (tsum[m] > bs[len - 1]) {
                ws[len] = wsum[m];
                bs[len] = tsum[m];
                len++;
            }
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long cap = in.nextLong();
            // Closed binary search: the last k with ws[k] <= cap. ws[0] = 0 <= cap, so k >= 0.
            int lo = 0, hi = len - 1, k = 0;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (ws[mid] <= cap) {
                    k = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            long ans = bs[k];
            out.append(ans).append('\n');   // viz: query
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
