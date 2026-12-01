import java.io.*;
import java.util.*;

public class Main {
    static long[] buf;
    static int len;

    static void collectSums(long[] w, int i, int end, long s) {
        if (i == end) {
            buf[len++] = s;
            return;
        }
        collectSums(w, i + 1, end, s + w[i]);
        collectSums(w, i + 1, end, s - w[i]);
        collectSums(w, i + 1, end, s);
    }

    static long[] sumsOf(long[] w, int from, int to) {
        int size = 1;
        for (int i = from; i < to; i++) size *= 3;
        buf = new long[size];
        len = 0;
        collectSums(w, from, to, 0);
        return buf;
    }

    static int lowerBound(long[] a, long v) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int m = (lo + hi) >>> 1;
            if (a[m] < v) lo = m + 1; else hi = m;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        long[] left = sumsOf(w, 0, n / 2);
        long[] right = sumsOf(w, n / 2, n);
        Arrays.sort(right);
        // Wrong: the count is an int. With 24 weights of 1 g and x = 1 it is about 2.7 * 10^10, and it wraps.
        int total = 0;
        for (long s : left) total += lowerBound(right, x - s + 1) - lowerBound(right, x - s);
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
