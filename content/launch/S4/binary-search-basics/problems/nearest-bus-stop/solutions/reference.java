import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long p = in.nextLong();
            // lowerBound: the first index i with a[i] >= p, or n when every stop is left of p.
            // Invariant: every index before lo is < p, every index from hi on is >= p.
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;  // viz: probe
                if (a[mid] < p) lo = mid + 1;
                else hi = mid;
            }
            int i = lo;
            // The nearest stop is a[i - 1] (the last stop left of p) or a[i] (the first stop at or right of p).
            // On a tie the left one wins, because its position is smaller.
            long ans;
            if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
            else ans = a[i];
            out.append(ans).append('\n');  // viz: pick
        }
        System.out.print(out);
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
