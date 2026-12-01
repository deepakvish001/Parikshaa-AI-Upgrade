import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] f = new long[n + 1];   // f[i] = fare from stop i to stop i + 1, i = 1..n - 1
        for (int i = 1; i < n; i++) f[i] = in.nextLong();
        // p[i] = fare from stop 1 to stop i, so the fare from l to r is p[r] - p[l]
        long[] p = new long[n + 1];
        for (int i = 2; i <= n; i++) {
            p[i] = p[i - 1] + f[i - 1];   // viz: prefix
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt();
            long b = in.nextLong();
            long lim = p[l] + b;   // stop r is reachable when p[r] <= lim
            // last true on r in l..n: p[r] <= lim is true, ..., true, false, ... (true at r = l)
            int lo = l, hi = n, ans = l;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            out.append(ans).append('\n');   // viz: rider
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
