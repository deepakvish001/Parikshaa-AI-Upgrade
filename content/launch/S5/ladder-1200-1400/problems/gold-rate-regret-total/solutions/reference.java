import java.io.*;
import java.util.*;

public class Main {
    // Sorts a[lo..hi) and returns the total regret of the pairs inside it. The regret of a pair with one
    // day in each half is added while the two sorted halves are merged.
    static long sortCount(long[] a, long[] tmp, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        int mid = lo + (hi - lo) / 2;
        long tot = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid, hi);
        long ls = 0;  // sum of the left values not yet moved to the output
        for (int k = lo; k < mid; k++) ls += a[k];
        int i = lo, k = lo;
        for (int j = mid; j < hi; j++) {
            long r = a[j];
            while (i < mid && a[i] <= r) {
                ls -= a[i];
                tmp[k++] = a[i++];
            }
            // a[i..mid) are all bigger than r: each pair regrets a[x] - r
            tot += ls - (long) (mid - i) * r;  // viz: add
            tmp[k++] = r;
        }
        while (i < mid) tmp[k++] = a[i++];
        for (int x = lo; x < hi; x++) a[x] = tmp[x];
        return tot;  // viz: merged
    }

    static long totalRegret(long[] p) {
        long[] a = p.clone();
        return sortCount(a, new long[a.length], 0, a.length);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(totalRegret(p));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
