import java.io.*;
import java.util.*;

public class Main {
    // Can every sack end with at most x kilos? Walk from the back wall to the door.
    static boolean canLevel(long[] a, long x) {
        long carry = 0;   // kilos that must be poured from sack i into sack i - 1
        for (int i = a.length - 1; i >= 1; i--) {
            long v = a[i] + carry;
            carry = v > x ? v - x : 0;   // viz: pour
        }
        return a[0] + carry <= x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long hi = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            hi = Math.max(hi, a[i]);   // making no move already works
        }
        long lo = 0, ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (canLevel(a, mid)) {
                ans = mid;   // viz: yes
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: no
            }
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
