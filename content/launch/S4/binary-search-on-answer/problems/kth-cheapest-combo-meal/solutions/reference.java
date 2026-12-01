import java.io.*;
import java.util.*;

public class Main {
    // How many combos cost at most x? p and d are sorted; j only moves left while i moves right.
    static long countLe(long[] p, long[] d, long x) {
        int j = d.length - 1;
        long cnt = 0;   // up to 10^10 combos: needs 64 bits
        for (long price : p) {
            while (j >= 0 && price + d[j] > x) j--;
            if (j < 0) break;   // every later paratha is dearer still: no drink fits
            cnt += j + 1;
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        long[] p = new long[n], d = new long[m];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        for (int j = 0; j < m; j++) d[j] = in.nextLong();
        Arrays.sort(p);
        Arrays.sort(d);
        long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];   // the cheapest and the dearest combo
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long c = countLe(p, d, mid);
            if (c >= k) {
                ans = mid;   // viz: yes
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: no
            }
        }
        long same = countLe(p, d, ans) - countLe(p, d, ans - 1);   // viz: tie
        System.out.println(ans + " " + same);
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
