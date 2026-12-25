import java.io.*;
import java.util.*;

public class Main {
    // Forward costs p a notch, backward q. Return the smallest total.
    static long leastEnergy(int n, long M, long p, long q, long[] a) {
        Arrays.sort(a);
        long[] b = new long[2 * n];
        long[] pre = new long[2 * n + 1];
        for (int i = 0; i < n; i++) {
            b[i] = a[i];
            b[i + n] = a[i] + M;
        }
        for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + b[i];
        long reach = q * M / (p + q), best = Long.MAX_VALUE;
        int lo = 0, mid = 0, hi = 0;
        for (int k = 0; k < n; k++) {
            long x = a[k] + M;
            while (hi < 2 * n && b[hi] <= x) hi++;
            while (b[lo] <= x - M) lo++;
            while (b[mid] < x - reach) mid++;
            long back = q * ((M - x) * (mid - lo) + pre[mid] - pre[lo]);
            long forth = p * (x * (hi - mid) - (pre[hi] - pre[mid]));
            long total = back + forth;  // viz: try
            best = Math.min(best, total);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long M = in.nextLong(), p = in.nextLong(), q = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(leastEnergy(n, M, p, q, a));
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
