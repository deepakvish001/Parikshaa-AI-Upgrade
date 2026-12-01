import java.io.*;
import java.util.*;

public class Main {
    static long seed = 2026;

    static int rnd(int m) {  // a small fixed random generator: a random index in 0..m-1
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) Long.remainderUnsigned(seed >>> 33, m);
    }

    // Quickselect: the k-th smallest (k is 1-based) of a. a is reordered, so pass a copy.
    // Each round picks a random pivot value v and runs the three-way partition of a[lo..hi]:
    // a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v. Only the side that holds index k - 1 is kept.
    static int kthSmallest(int[] a, int k) {
        int idx = k - 1, lo = 0, hi = a.length - 1;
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

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int k = in.nextInt();
            int[] b = marks.clone();  // quickselect reorders, so each question works on a fresh copy
            out.append(kthSmallest(b, k)).append('\n');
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
