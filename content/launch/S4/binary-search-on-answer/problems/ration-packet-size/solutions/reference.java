import java.io.*;
import java.util.*;

public class Main {
    // Bags needed with bag size p: a shop that needs x kilos gets ceil(x / p) bags.
    // x can be 10^12 and the count 5 * 10^16, so everything is long; we stop once the count passes t.
    static long bagsAt(long[] a, long p, long t) {
        long total = 0;
        for (long x : a) {
            total += (x + p - 1) / p;
            if (total > t) return total;
        }
        return total;
    }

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
        // Every shop needs at least 1 bag, whatever the size. With fewer than n bags nothing works.
        if (t < n) {
            System.out.println(-1);
            return;
        }
        // Decision: are t bags enough with size p? If p works, p + 1 works too.
        // lo = 1 is the smallest bag; hi = max(a) works, because then every shop gets 1 bag and n <= t.
        long lo = 1, hi = top;
        long ans = hi;  // viz: range
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long bags = bagsAt(a, mid, t);  // viz: mid
            if (bags <= t) {
                ans = mid;
                hi = mid - 1;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        System.out.println(ans + " " + bagsAt(a, ans, t));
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
