import java.io.*;
import java.util.*;

// Mistake: grows the window with >= and <= instead of > and <. A student with the same height as
// the shortest (or tallest) one inside is already in a correct place, but this pulls it in,
// so the window is longer than needed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int l = 0;
        while (l + 1 < n && a[l] <= a[l + 1]) l++;
        if (l == n - 1) {
            System.out.println("0 0");
            return;
        }
        int r = n - 1;
        while (a[r - 1] <= a[r]) r--;
        int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;
        for (int i = l; i <= r; i++) {
            lo = Math.min(lo, a[i]);
            hi = Math.max(hi, a[i]);
        }
        while (l > 0 && a[l - 1] >= lo) l--;
        while (r < n - 1 && a[r + 1] <= hi) r++;
        System.out.println((l + 1) + " " + (r + 1));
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
