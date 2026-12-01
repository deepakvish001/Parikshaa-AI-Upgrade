import java.io.*;
import java.util.*;

public class Main {
    static final long SHIFT = 1L << 17;  // van numbers are below 2^17, so a key keeps the distance and the van apart
    static final Random rng = new Random(7);

    // Return the k-th smallest key (k counts from 1) of a[lo..hi]. The keys are all different.
    static long selectKth(long[] a, int lo, int hi, int k) {
        int r = lo + rng.nextInt(hi - lo + 1);
        long t = a[r]; a[r] = a[hi]; a[hi] = t;
        long pivot = a[hi];
        int store = lo;
        for (int j = lo; j < hi; j++) {
            if (a[j] < pivot) {
                t = a[store]; a[store] = a[j]; a[j] = t;
                store++;
            }
        }
        t = a[store]; a[store] = a[hi]; a[hi] = t;
        int smaller = store - lo;  // viz: split
        if (k <= smaller) return selectKth(a, lo, store - 1, k);
        if (k == smaller + 1) return pivot;  // viz: found
        return selectKth(a, store + 1, hi, k - smaller - 1);
    }

    static long[] callVans(long[] p, long x, int k) {
        int n = p.length;
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) {
            long d = Math.abs(p[i] - x);
            long key = d * SHIFT + i;  // viz: key
            keys[i] = key;
        }
        long kth = selectKth(keys.clone(), 0, n - 1, k);
        long van = kth % SHIFT + 1;
        // The k nearest vans are exactly the keys up to kth.
        long total = 0;
        for (long v : keys) if (v <= kth) total += v / SHIFT;
        return new long[] {van, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long x = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        long[] ans = callVans(p, x, k);
        System.out.println(ans[0] + " " + ans[1]);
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
