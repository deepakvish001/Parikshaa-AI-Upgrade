import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // The window is days l..r (0-based). total can reach 2 * 10^14, so long.
        final int NONE = n + 1;  // "not found yet"
        int best = NONE, l = 0;
        long total = 0;
        for (int r = 0; r < n; r++) {
            total += a[r];  // grow: day r joins on the right
            while (total >= S) {  // the window reaches the target: record it, then try a shorter one
                best = Math.min(best, r - l + 1);  // viz: fits
                total -= a[l];
                l++;  // viz: shrink
            }
        }
        System.out.println(best == NONE ? 0 : best);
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
