import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Day i (0-based) is inside every stretch l..r with l <= i <= r: (i + 1) choices for l and
        // (n - i) choices for r, so it adds a[i] * (i + 1) * (n - i) to the grand total.
        long total = 0;
        for (int i = 0; i < n; i++) {
            long k = (long) (i + 1) * (n - i) % MOD;  // viz: count
            // In Java a negative a[i] % MOD is negative: add MOD to bring it into 0..MOD - 1.
            long v = (a[i] % MOD + MOD) % MOD;
            total = (total + v * k) % MOD;  // viz: add
        }
        System.out.println(total);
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
