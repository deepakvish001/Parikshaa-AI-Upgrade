import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);  // viz: sorted
        // l is the cheapest snack still in play, r the costliest. Each step settles one of them.
        int l = 0, r = n - 1;
        long count = 0;  // up to about 2 * 10^10 pairs: 64-bit
        while (l < r) {
            if (a[l] + a[r] <= x) {
                // a[l] fits with a[r], so it fits with every price between l + 1 and r: r - l pairs.
                count += r - l;  // viz: fit
                l++;
            } else {
                // a[r] is too costly even with the cheapest snack left, so it fits with nobody.
                r--;  // viz: drop
            }
        }
        System.out.println(count);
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
