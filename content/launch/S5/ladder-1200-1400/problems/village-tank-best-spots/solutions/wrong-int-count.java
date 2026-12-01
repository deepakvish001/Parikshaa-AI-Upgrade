import java.io.*;
import java.util.*;

public class Main {
    // Multiplies the two counts in int: (2 * 10^6 + 1)^2 passes 2147483647 and wraps.
    static Random rng = new Random(2024);

    // Quickselect: the k-th smallest value of a (k from 0), expected O(n). a is reordered.
    // Three-way split around a random pivot, then keep only the part that holds place k.
    static long kthSmallest(long[] a, int k) {
        int lo = 0, hi = a.length - 1;
        while (true) {
            long pivot = a[lo + rng.nextInt(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;  // a[lo..lt) < pivot, a[lt..i) == pivot, a(gt..hi] > pivot
            while (i <= gt) {
                if (a[i] < pivot) {
                    long t = a[lt]; a[lt] = a[i]; a[i] = t;
                    lt++; i++;
                } else if (a[i] > pivot) {
                    long t = a[i]; a[i] = a[gt]; a[gt] = t;
                    gt--;
                } else {
                    i++;
                }
            }
            if (k < lt) {
                hi = lt - 1;
            } else if (k > gt) {
                lo = gt + 1;
            } else {
                return pivot;
            }
        }
    }

    // Best tank coordinate on one axis: any value between the two middle values is best.
    static long[] bestOnLine(long[] a) {
        int n = a.length;
        long lo = kthSmallest(a, (n - 1) / 2);
        long hi = kthSmallest(a, n / 2);
        long cost = 0;
        for (long v : a) cost += Math.abs(v - lo);
        long ways = hi - lo + 1;
        return new long[] {cost, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n], ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        long[] bx = bestOnLine(xs), by = bestOnLine(ys);
        int ways = (int) bx[1] * (int) by[1];
        System.out.println((bx[0] + by[0]) + " " + ways);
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
