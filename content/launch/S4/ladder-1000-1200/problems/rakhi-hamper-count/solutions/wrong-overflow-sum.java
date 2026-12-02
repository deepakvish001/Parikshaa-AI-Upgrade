import java.io.*;
import java.util.*;

// Mistake: searches up to hi = 2 * 10^9 and adds up every shortfall before comparing with k.
// For a large guess, a[i] * x is near 2 * 10^18 and the sum of many of them wraps around past
// 2^63, so an impossible guess can look possible.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        long lo = 0, hi = 2000000000L, ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long need = 0;
            for (int i = 0; i < n; i++) need += Math.max(0, a[i] * mid - b[i]);
            if (need <= k) { ans = mid; lo = mid + 1; } else hi = mid - 1;
        }
        System.out.println(ans);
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
