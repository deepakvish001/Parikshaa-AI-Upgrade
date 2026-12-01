import java.io.*;
import java.util.*;

// Mistake: reads every value as a long, but adds up the bags in an int with no early stop.
// With small bags the true count passes 2^31 - 1, wraps around, and a size that needs far
// more than t bags seems to be enough.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n];
        long top = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            top = Math.max(top, a[i]);
        }
        if (t < n) {
            System.out.println(-1);
            return;
        }
        long lo = 1, hi = top, ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            int bags = 0;
            for (long x : a) bags += (int) ((x + mid - 1) / mid);
            if (bags <= t) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int used = 0;
        for (long x : a) used += (int) ((x + ans - 1) / ans);
        System.out.println(ans + " " + used);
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
