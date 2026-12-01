import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long k;
    static int[] s, d;

    // How many cells have price <= x? Stops as soon as the count reaches k.
    static long countAtMost(long x) {
        int j = n;
        long total = 0;
        for (int i = 0; i < n; i++) {
            while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;   // int price: s[i] + (j - 1) * d[i] wraps past 2^31 - 1
            if (j == 0) break;
            total += j;
            if (total >= k) return total;   // cap: we only need to know "at least k"
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        k = in.nextLong();
        s = new int[n];
        d = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        long lo = s[0];                                // the cheapest cell, row 1, column 1
        long hi = s[n - 1] + (n - 1) * d[n - 1];   // int product, wraps too; the costliest cell, row n, column n
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = countAtMost(mid);
            if (cnt >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
