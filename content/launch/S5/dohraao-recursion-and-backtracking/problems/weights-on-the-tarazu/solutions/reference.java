import java.io.*;
import java.util.*;

public class Main {
    static long[] buf;
    static int len;

    // s is (right pan) - (dal pan) for the weights before i in this half.
    static void collectSums(long[] w, int i, int end, long s) {
        if (i == end) {
            buf[len++] = s;  // viz: leaf
            return;
        }
        collectSums(w, i + 1, end, s + w[i]);  // weight i on the right pan
        collectSums(w, i + 1, end, s - w[i]);  // weight i on the dal pan
        collectSums(w, i + 1, end, s);         // weight i stays in the box
    }

    static long[] sumsOf(long[] w, int from, int to) {
        int size = 1;
        for (int i = from; i < to; i++) size *= 3;
        buf = new long[size];
        len = 0;
        collectSums(w, from, to, 0);
        return buf;
    }

    // first position in a (sorted) with a value >= v
    static int lowerBound(long[] a, long v) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int m = (lo + hi) >>> 1;
            if (a[m] < v) lo = m + 1; else hi = m;
        }
        return lo;
    }

    static long countWays(long[] w, long x) {
        int n = w.length;
        int mid = n / 2;
        long[] left = sumsOf(w, 0, mid);
        long[] right = sumsOf(w, mid, n);
        Arrays.sort(left);
        Arrays.sort(right);
        // The scale balances when (left half part) + (right half part) = x.
        long total = 0;
        for (long s : left) {
            long need = x - s;
            long found = lowerBound(right, need + 1) - lowerBound(right, need);
            total += found;  // viz: match
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(countWays(w, x));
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
