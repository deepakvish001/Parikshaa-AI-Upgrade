import java.io.*;
import java.util.*;

public class Main {
    // Bug: looks for the first hall with capacity > g instead of >= g. A hall that seats exactly
    // g guests is big enough, and when it is the cheapest one this prints a higher rent or -1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] halls = new long[n];
        for (int i = 0; i < n; i++) {
            long c = in.nextInt(), r = in.nextInt();
            halls[i] = (c << 31) | r;
        }
        Arrays.sort(halls);
        int[] cap = new int[n], suf = new int[n];
        for (int i = 0; i < n; i++) cap[i] = (int) (halls[i] >> 31);
        for (int i = n - 1; i >= 0; i--) {
            int r = (int) (halls[i] & ((1L << 31) - 1));
            suf[i] = (i == n - 1) ? r : Math.min(r, suf[i + 1]);
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int g = in.nextInt();
            int lo = 0, hi = n - 1, idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (cap[mid] > g) {
                    idx = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(idx >= 0 ? suf[idx] : -1).append('\n');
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
}
