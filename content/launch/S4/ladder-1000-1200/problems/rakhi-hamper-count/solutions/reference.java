import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long k;
    static long[] a, b;

    // Can we pack x hampers? Stop as soon as the units to buy pass k.
    static boolean canPack(long x) {
        long need = 0;
        for (int i = 0; i < n; i++) {
            long want = a[i] * x;  // x <= (b[i] + k) / a[i], so want <= 2 * 10^9
            if (want > b[i]) {
                need += want - b[i];
                if (need > k) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        k = in.nextLong();
        a = new long[n];
        b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        // lo: the stock alone allows lo hampers. hi: x * a[i] <= b[i] + k for every i.
        long lo = Long.MAX_VALUE, hi = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            lo = Math.min(lo, b[i] / a[i]);
            hi = Math.min(hi, (b[i] + k) / a[i]);
        }
        long ans = lo;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (canPack(mid)) {
                ans = mid;
                lo = mid + 1;  // viz: yes
            } else {
                hi = mid - 1;  // viz: no
            }
        }
        System.out.println(ans);  // viz: done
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
