import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the pack totals in int. 3 dishes of 10^9 grams already pass 2^31 - 1, the
    // weight wraps around to a negative number, and a pack that is far too heavy seems to fit.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] w = new int[n], t = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        int full = 1 << n;
        int[] wsum = new int[full], tsum = new int[full];
        for (int mask = 1; mask < full; mask++) {
            int low = mask & -mask;
            int i = Integer.numberOfTrailingZeros(low);
            wsum[mask] = wsum[mask ^ low] + w[i];
            tsum[mask] = tsum[mask ^ low] + t[i];
        }
        StringBuilder out = new StringBuilder();
        long[] key = new long[full];
        for (int m = 0; m < full; m++) key[m] = ((long) wsum[m] << 20) | m;
        Arrays.sort(key);
        int[] ws = new int[full + 1], bs = new int[full + 1];
        int len = 1;
        for (int j = 0; j < full; j++) {
            int m = (int) (key[j] & (full - 1));
            if (tsum[m] > bs[len - 1]) {
                ws[len] = wsum[m];
                bs[len] = tsum[m];
                len++;
            }
        }
        while (q-- > 0) {
            long cap = in.nextLong();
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
            out.append(bs[k]).append('\n');
        }
        System.out.print(out);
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
