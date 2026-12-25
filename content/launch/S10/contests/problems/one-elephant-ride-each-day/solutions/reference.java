import java.io.*;
import java.util.*;

public class Main {
    static int daysNeeded(int[] a, long limit) {
        int days = 1;
        long total = 0, top = 0;
        for (int x : a) {
            total += x;
            top = Math.max(top, x);
            if (total - top > limit) {
                days++;
                total = x;
                top = x;
            }
        }
        return days;
    }

    // a[0..n-1] are the walking times. Return the smallest daily limit T.
    static long minLimit(int n, int d, int[] a) {
        long lo = 0, hi = 0;
        for (int x : a) hi += x;
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (daysNeeded(a, mid) <= d) {  // viz: try
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(minLimit(n, d, a));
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
