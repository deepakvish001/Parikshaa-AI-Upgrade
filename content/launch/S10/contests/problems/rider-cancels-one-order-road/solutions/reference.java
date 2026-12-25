import java.io.*;
import java.util.*;

public class Main {
    static long rideCost(long low, long high) {
        long left = Math.max(0L, -low), right = Math.max(0L, high);
        return left + right + Math.min(left, right);
    }

    static long shortestRide(long[] x) {
        if (x.length == 1) return 0;
        long lo1 = Long.MAX_VALUE, lo2 = Long.MAX_VALUE, hi1 = Long.MIN_VALUE, hi2 = Long.MIN_VALUE;
        for (long v : x) {
            lo2 = Math.min(lo2, Math.max(lo1, v));  // viz: see
            lo1 = Math.min(lo1, v);
            hi2 = Math.max(hi2, Math.min(hi1, v));
            hi1 = Math.max(hi1, v);
        }
        return Math.min(rideCost(lo2, hi1), rideCost(lo1, hi2));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        System.out.println(shortestRide(x));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
