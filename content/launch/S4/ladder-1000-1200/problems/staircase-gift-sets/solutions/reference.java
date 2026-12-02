import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long b = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        // The set is boxes l..r (0-based). total is their price, up to 2 * 10^14, so long.
        int l = 0, best = 0;
        long total = 0;
        for (int r = 0; r < n; r++) {
            if (r > 0 && p[r] < p[r - 1]) {
                // the price drops: no set can hold both r - 1 and r, so start again at r
                l = r;
                total = 0;  // viz: drop
            }
            total += p[r];  // viz: add
            while (total > b) {
                total -= p[l];
                l++;  // viz: shrink
            }
            if (r - l + 1 > best) {
                best = r - l + 1;  // viz: best
            }
        }
        System.out.println(best);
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
