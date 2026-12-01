import java.io.*;
import java.util.*;

// Mistake: computes the flowers needed, m * k, in int. For m = k = 65536 the product 2^32 wraps
// to 0, the "-1" test passes, and the search (which trusts that test and starts from the last
// day) prints a day although m garlands can never be made.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] b = new int[n];
        int lo = Integer.MAX_VALUE, hi = 0;
        for (int i = 0; i < n; i++) {
            b[i] = in.nextInt();
            lo = Math.min(lo, b[i]);
            hi = Math.max(hi, b[i]);
        }
        int need = m * k;
        if (need > n) {
            System.out.println(-1);
            return;
        }
        long ans = hi;   // "an answer exists, and on the last day every flower is open"
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int made = 0, run = 0;
            for (int v : b) {
                if (v <= mid) {
                    run++;
                    if (run == k) {
                        made++;
                        run = 0;
                    }
                } else {
                    run = 0;
                }
            }
            if (made >= m) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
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
