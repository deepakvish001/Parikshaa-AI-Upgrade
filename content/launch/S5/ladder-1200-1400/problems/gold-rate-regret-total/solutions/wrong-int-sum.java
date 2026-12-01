import java.io.*;
import java.util.*;

public class Main {
    // Bug: the total is an int. It passes 2147483647 as soon as the regrets add up to more than about
    // 2.1 * 10^9 rupees, and wraps round to a wrong (often negative) number.
    static int total;

    static void sortCount(long[] a, long[] tmp, int lo, int hi) {
        if (hi - lo <= 1) return;
        int mid = lo + (hi - lo) / 2;
        sortCount(a, tmp, lo, mid);
        sortCount(a, tmp, mid, hi);
        long ls = 0;
        for (int k = lo; k < mid; k++) ls += a[k];
        int i = lo, k = lo;
        for (int j = mid; j < hi; j++) {
            long r = a[j];
            while (i < mid && a[i] <= r) {
                ls -= a[i];
                tmp[k++] = a[i++];
            }
            total += (int) (ls - (long) (mid - i) * r);
            tmp[k++] = r;
        }
        while (i < mid) tmp[k++] = a[i++];
        for (int x = lo; x < hi; x++) a[x] = tmp[x];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        sortCount(p, new long[n], 0, n);
        System.out.println(total);
    }
}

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
