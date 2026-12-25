import java.io.*;
import java.util.*;

public class Main {
    static long[] p, prv, cur;

    static void solve(int lo, int hi, int a, int b) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, cut = a;
        long best = Long.MAX_VALUE;
        for (int j = a; j <= Math.min(b, mid - 1); j++) {
            long value = prv[j] + (p[mid] - p[j]) * (mid - j);
            if (value < best) { best = value; cut = j; }
        }
        cur[mid] = best;  // viz: fill
        solve(lo, mid - 1, a, cut);
        solve(mid + 1, hi, cut, b);
    }

    // t[0..n-1] are the minutes. Return the smallest total guard-minutes.
    static long leastGuard(int n, int k, int[] t) {
        int[] s = t.clone();
        Arrays.sort(s);
        p = new long[n + 1];
        prv = new long[n + 1];
        for (int i = 0; i < n; i++) p[i + 1] = p[i] + s[i];
        for (int i = 0; i <= n; i++) prv[i] = p[i] * i;
        for (int layer = 2; layer <= k; layer++) {
            cur = new long[n + 1];
            solve(layer, n, layer - 1, n - 1);
            prv = cur;
        }
        return prv[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(leastGuard(n, k, t));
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
