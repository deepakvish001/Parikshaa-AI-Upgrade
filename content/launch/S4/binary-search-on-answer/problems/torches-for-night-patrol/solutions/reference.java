import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        long[] c = new long[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        Arrays.sort(c);
        long[] pre = new long[m + 1];   // pre[k]: total charge of the k weakest batteries
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + c[i];
        StringBuilder sb = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long g = in.nextInt();
            long lo = 1, hi = pre[m] / g, ans = 0;   // T = 0 always works; g torches burn g hours per hour
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                int k = firstAtLeast(c, mid);   // c[0..k-1] < mid
                long full = m - k;   // the others give mid hours each, never more
                boolean ok = full >= g || pre[k] + mid * full >= g * mid;   // viz: check
                if (ok) {
                    ans = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            sb.append(ans).append('\n');   // viz: answer
        }
        System.out.print(sb);
    }

    // The first index i with c[i] >= x (c.length if none): the module's binary search, "first true".
    static int firstAtLeast(long[] c, long x) {
        int lo = 0, hi = c.length - 1, res = c.length;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (c[mid] >= x) {
                res = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return res;
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
