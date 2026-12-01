import java.io.*;
import java.util.*;

public class Main {
    static long seed = 504;

    static int rnd(int m) {  // a small fixed random generator: a random index in 0..m-1
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) Long.remainderUnsigned(seed >>> 33, m);
    }

    // Quickselect for the lower median: the height at 0-based index (n - 1) / 2 after sorting.
    // Random pivot value v, three-way partition of a[lo..hi] into < v, == v, > v, keep only the side
    // that holds the index. Expected O(n). a is reordered.
    static int lowerMedian(int[] a) {
        int idx = (a.length - 1) / 2, lo = 0, hi = a.length - 1;
        while (true) {
            int v = a[lo + rnd(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (a[i] < v) { int t = a[lt]; a[lt] = a[i]; a[i] = t; lt++; i++; }
                else if (a[i] > v) { int t = a[i]; a[i] = a[gt]; a[gt] = t; gt--; }
                else i++;
            }
            if (idx < lt) {
                hi = lt - 1;  // viz: left
            } else if (idx <= gt) {
                return v;  // viz: found
            } else {
                lo = gt + 1;  // viz: right
            }
        }
    }

    // Students whose height differs from m by at most d (both ends included).
    static int countWithin(int[] a, int m, int d) {
        int near = 0;
        for (int h : a) if (Math.abs(h - m) <= d) near++;
        return near;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), d = in.nextInt();
            int[] heights = new int[n];
            for (int i = 0; i < n; i++) heights[i] = in.nextInt();
            int m = lowerMedian(heights);  // reorders heights; the count does not care about order
            int near = countWithin(heights, m, d);
            out.append(m).append(' ').append(near).append('\n');  // viz: near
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
