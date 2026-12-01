import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Sum over all stretches a[l..r] of (max - min), modulo 10^9 + 7.
    // = (sum of the maximums of all stretches) - (sum of the minimums of all stretches).
    // Each element adds a[t] * (t - p) * (i - t): it is the max (or min) of every stretch that
    // starts after p and ends before i. Ties: p stops at a strictly bigger (smaller) value, i at
    // an equal or bigger (smaller) one, so a stretch with equal maximums belongs to the last of them.
    static long totalSwing(long[] a) {
        int n = a.length;
        int[] st = new int[n];
        int top = -1;
        long sumMax = 0;  // kept modulo MOD
        for (int i = 0; i <= n; i++) {
            while (top >= 0 && (i == n || a[st[top]] <= a[i])) {
                int t = st[top--];
                int p = top >= 0 ? st[top] : -1;
                long count = (long) (t - p) * (i - t) % MOD;  // up to 2.5 * 10^9: needs a long
                sumMax = (sumMax + a[t] % MOD * count) % MOD;  // viz: own_max
            }
            if (i < n) st[++top] = i;
        }
        top = -1;
        long sumMin = 0;
        for (int i = 0; i <= n; i++) {
            while (top >= 0 && (i == n || a[st[top]] >= a[i])) {
                int t = st[top--];
                int p = top >= 0 ? st[top] : -1;
                long count = (long) (t - p) * (i - t) % MOD;
                sumMin = (sumMin + a[t] % MOD * count) % MOD;  // viz: own_min
            }
            if (i < n) st[++top] = i;
        }
        // Both sums are already reduced, so sumMax - sumMin can be negative: add MOD back.
        return ((sumMax - sumMin) % MOD + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(totalSwing(a));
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
