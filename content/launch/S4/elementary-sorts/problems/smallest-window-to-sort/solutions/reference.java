import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // l = the first step down from the left: the first index with a[l] > a[l + 1].
        int l = 0;
        while (l + 1 < n && a[l] <= a[l + 1]) {
            l++;  // viz: scan-left
        }
        if (l == n - 1) {
            System.out.println("0 0");  // already non-decreasing
            return;
        }
        // r = the last step down from the right: the last index with a[r - 1] > a[r].
        int r = n - 1;
        while (a[r - 1] <= a[r]) {
            r--;  // viz: scan-right
        }
        // The smallest and largest values inside decide how far the window must grow.
        int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;
        for (int i = l; i <= r; i++) lo = Math.min(lo, a[i]);
        for (int i = l; i <= r; i++) hi = Math.max(hi, a[i]);  // viz: range
        while (l > 0 && a[l - 1] > lo) {
            l--;  // viz: left
        }
        while (r < n - 1 && a[r + 1] < hi) {
            r++;  // viz: right
        }
        System.out.println((l + 1) + " " + (r + 1));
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
