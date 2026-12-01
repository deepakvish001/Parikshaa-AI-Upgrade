import java.io.*;
import java.util.*;

public class Main {
    static int filled;

    // Pick / not-pick over the items w[i..end-1]: store the sum of every choice in out.
    // Sums reach 3.6 * 10^13, so everything is long.
    static void listSums(long[] w, int i, int end, long s, long[] out) {
        if (i == end) {
            out[filled++] = s;  // viz: half
            return;
        }
        listSums(w, i + 1, end, s + w[i], out);
        listSums(w, i + 1, end, s, out);
    }

    // The index of the largest value <= target in the sorted array a, or -1.
    static int lastAtMost(long[] a, long target) {
        int lo = 0, hi = a.length - 1, ans = -1;
        while (lo <= hi) {
            int m = (lo + hi) >>> 1;
            if (a[m] <= target) {
                ans = m;
                lo = m + 1;
            } else {
                hi = m - 1;
            }
        }
        return ans;
    }

    static long bestLoad(long[] w, long W) {
        int n = w.length;
        int mid = n / 2;
        long[] first = new long[1 << mid];
        long[] second = new long[1 << (n - mid)];
        filled = 0;
        listSums(w, 0, mid, 0, first);
        filled = 0;
        listSums(w, mid, n, 0, second);
        Arrays.sort(second);
        long best = 0;
        for (long x : first) {
            if (x > W) continue;
            // second[0] is 0 (the empty choice), so an index always exists once x <= W.
            long y = second[lastAtMost(second, W - x)];
            if (x + y > best) {
                best = x + y;  // viz: best
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long W = in.nextLong();
        long[] w = new long[n];
        for (int j = 0; j < n; j++) w[j] = in.nextLong();
        System.out.println(bestLoad(w, W));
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
