import java.io.*;
import java.util.*;

public class Main {
    // How many cells of the chart are <= x. Line i of the short side (i = 1..r) holds
    // i, 2i, 3i, ..., c*i, so min(c, x / i) of its cells are <= x. Stop once the count reaches k.
    static long cellsUpto(long x, long r, long c, long k) {
        long total = 0;
        for (long i = 1; i <= r; i++) {
            long t = x / i;
            if (t == 0) break;
            total += Math.min(t, c);
            if (total >= k) break;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), m = in.nextLong(), k = in.nextLong();
        long r = Math.min(n, m), c = Math.max(n, m);   // loop over the short side
        // First true: the smallest x with at least k cells <= x. That x is the k-th number.
        long lo = 1, hi = n * m;   // n * m is up to 10^14: long
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = cellsUpto(mid, r, c, k);
            if (cnt >= k) {
                ans = mid;   // viz: enough
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: too-few
            }
        }
        System.out.println(ans);   // viz: answer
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
