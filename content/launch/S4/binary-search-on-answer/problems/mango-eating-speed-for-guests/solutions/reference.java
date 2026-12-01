import java.io.*;
import java.util.*;

public class Main {
    // Hours to peel every crate at speed s: a crate of x mangoes takes ceil(x / s) hours.
    // The total can reach 5 * 10^13 at s = 1, so it is a long, and we stop once it passes h.
    static long hoursAt(long[] a, long s, long h) {
        long total = 0;
        for (long x : a) {
            total += (x + s - 1) / s;
            if (total > h) return total;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long h = in.nextLong();
        long[] a = new long[n];
        long top = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            top = Math.max(top, a[i]);
        }
        // Decision: can every crate be peeled in h hours at speed s? If s works, s + 1 works too.
        // lo = 1 is the slowest speed; hi = max(a) always works, because then each crate takes 1 hour and n <= h.
        long lo = 1, hi = top;
        long ans = hi;  // viz: range
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long hours = hoursAt(a, mid, h);  // viz: mid
            if (hours <= h) {
                ans = mid;
                hi = mid - 1;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        System.out.println(ans);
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
