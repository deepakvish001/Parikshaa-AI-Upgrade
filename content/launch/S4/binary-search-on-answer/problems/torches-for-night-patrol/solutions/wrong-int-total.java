import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        Arrays.sort(c);
        // Mistake: the prefix sums of the charges are kept in int. 3 batteries of 10^9 already pass 2^31 - 1,
        // the sum wraps around to a negative number, and both hi and the check go wrong.
        int[] pre = new int[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + c[i];
        StringBuilder sb = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long g = in.nextInt();
            long lo = 1, hi = pre[m] / g, ans = 0;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                int k = firstAtLeast(c, mid);
                long full = m - k;
                boolean ok = full >= g || pre[k] + mid * full >= g * mid;
                if (ok) {
                    ans = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            sb.append(ans).append('\n');
        }
        System.out.print(sb);
    }

    static int firstAtLeast(int[] c, long x) {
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

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
