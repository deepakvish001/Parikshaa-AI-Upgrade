import java.io.*;
import java.util.*;

public class Main {
    // Bug: finds the turn as the first i with a[i] < a[0] (0 when there is no drop), then looks for the floor
    // in the heavy run a[0..piv - 1] whenever x >= a[0]. When the stand is not turned, piv = 0 and that run is
    // empty, so every floor of a weight >= a[0] comes out as -1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int lo = 0, hi = n - 1, piv = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < a[0]) { piv = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            if (a[0] <= x) { lo = 0; hi = piv - 1; }
            else { lo = piv; hi = n - 1; }
            int f = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) { f = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
            else { lo = 0; hi = piv - 1; }
            int c = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= x) { c = mid; hi = mid - 1; }
                else lo = mid + 1;
            }
            out.append(f >= 0 ? a[f] : -1).append(' ').append(c >= 0 ? a[c] : -1).append('\n');
        }
        System.out.print(out);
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
