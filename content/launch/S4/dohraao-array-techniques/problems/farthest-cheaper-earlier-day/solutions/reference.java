import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        // low[i] = cheapest price on days 0..i; high[j] = dearest price on days j..n-1.
        long[] low = a.clone(), high = a.clone();
        for (int k = 1; k < n; k++) low[k] = Math.min(low[k - 1], a[k]);
        for (int k = n - 2; k >= 0; k--) high[k] = Math.max(high[k + 1], a[k]);
        int best = 0;
        int i = 0, j = 0;
        while (i < n && j < n) {
            if (low[i] <= high[j]) {  // some day <= i is at most some day >= j: a gap of j - i works
                best = Math.max(best, j - i);  // viz: fits
                j++;
            } else {
                i++;  // viz: skip
            }
        }
        System.out.println(best);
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
