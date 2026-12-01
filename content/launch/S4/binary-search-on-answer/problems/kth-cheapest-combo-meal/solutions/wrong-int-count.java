import java.io.*;
import java.util.*;

public class Main {
    // Mistake: the count is an int. With 10^5 parathas and 10^5 drinks there are 10^10 combos,
    // so the count wraps past 2^31 - 1 and the search goes the wrong way.
    static int countLe(long[] p, long[] d, long x) {
        int j = d.length - 1;
        int cnt = 0;
        for (long price : p) {
            while (j >= 0 && price + d[j] > x) j--;
            if (j < 0) break;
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
        long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (countLe(p, d, mid) >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        long same = (long) countLe(p, d, ans) - countLe(p, d, ans - 1);
        System.out.println(ans + " " + same);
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
