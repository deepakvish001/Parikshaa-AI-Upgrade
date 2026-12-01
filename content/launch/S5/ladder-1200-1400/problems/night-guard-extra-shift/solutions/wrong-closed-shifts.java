import java.io.*;
import java.util.*;

public class Main {
    // Treats a shift a b as covering minutes a to b both included, one minute too many.
    static long[] bs, be, pre;  // merged blocks [bs[j], be[j]) and prefix sums of their lengths
    static int k;

    // Sort by start and glue overlapping or touching shifts: disjoint covered blocks [s, e).
    static void mergeShifts(long[][] shifts) {
        Arrays.sort(shifts, (x, y) -> Long.compare(x[0], y[0]));
        bs = new long[shifts.length];
        be = new long[shifts.length];
        k = 0;
        for (long[] sh : shifts) {
            if (k > 0 && sh[0] <= be[k - 1]) {
                be[k - 1] = Math.max(be[k - 1], sh[1] + 1);
            } else {
                bs[k] = sh[0];
                be[k] = sh[1] + 1;
                k++;
            }
        }
        pre = new long[k + 1];
        for (int j = 0; j < k; j++) pre[j + 1] = pre[j] + be[j] - bs[j];
    }

    // covered minutes in [0, p)
    static long coveredBefore(long p) {
        int lo = 0, hi = k;  // number of blocks with start <= p
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (bs[mid] <= p) lo = mid + 1;
            else hi = mid;
        }
        if (lo == 0) return 0;
        return pre[lo - 1] + Math.min(be[lo - 1], p) - bs[lo - 1];
    }

    static long bestCover(long[][] shifts, long T, long D) {
        mergeShifts(shifts);
        // The covered part of a window [x, x + D) is smallest at x = 0, x = T - D, at the end of a
        // block, or where the window's end meets the start of a block.
        ArrayList<Long> cand = new ArrayList<>();
        cand.add(0L);
        cand.add(T - D);
        for (int j = 0; j < k; j++) {
            if (be[j] <= T - D) cand.add(be[j]);
            if (bs[j] - D >= 0) cand.add(bs[j] - D);
        }
        long least = D;
        for (long x : cand) {
            long inside = coveredBefore(x + D) - coveredBefore(x);
            least = Math.min(least, inside);
        }
        return pre[k] + D - least;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong(), D = in.nextLong();
        long[][] shifts = new long[n][2];
        for (int i = 0; i < n; i++) {
            shifts[i][0] = in.nextLong();
            shifts[i][1] = in.nextLong();
        }
        System.out.println(bestCover(shifts, T, D));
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
