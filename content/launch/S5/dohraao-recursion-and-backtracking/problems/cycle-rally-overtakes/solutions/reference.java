import java.io.*;
import java.util.*;

public class Main {
    static long[] buf;  // shared buffer for merging

    // Sorts f[lo..hi) and returns how many pairs i < j in it have f[i] > f[j]:
    // a rider who left later and finished strictly earlier.
    static long sortCount(long[] f, int lo, int hi) {
        if (hi - lo == 1) {
            long done = 0;  // viz: base
            return done;
        }
        int mid = (lo + hi) / 2;
        // Leap of faith: both halves come back sorted, with their own pairs counted.
        long left = sortCount(f, lo, mid);
        long right = sortCount(f, mid, hi);
        // Count the pairs across the halves while merging.
        int i = lo, j = mid, k = lo;
        long cross = 0;  // up to about 5 * 10^9: long
        while (i < mid && j < hi) {
            if (f[i] <= f[j]) {
                buf[k++] = f[i++];  // equal finish times are not an overtake
            } else {
                buf[k++] = f[j++];
                cross += mid - i;  // f[j] beats every rider still waiting in the left half
            }
        }
        while (i < mid) buf[k++] = f[i++];
        while (j < hi) buf[k++] = f[j++];
        for (int t = lo; t < hi; t++) f[t] = buf[t];
        long total = left + right + cross;  // viz: merge
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long g = in.nextLong(), dist = in.nextLong();
        long[] f = new long[n];
        for (int k = 0; k < n; k++) {
            // Rider k (from 0) starts at k * g seconds and rides dist km at p seconds per km.
            f[k] = k * g + dist * in.nextLong();
        }
        buf = new long[n];
        System.out.println(sortCount(f, 0, n));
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
