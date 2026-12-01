import java.io.*;
import java.util.*;

// Wrong: keeps the hours and the hundredths in int. 100 * hours passes 2^31 - 1 once the trip
// is longer than about 2.1 * 10^7 hours, wraps around, and a slow speed looks fast enough.
public class Main {
    static int n;
    static long h;
    static int[] d;

    static long trip(int s) {
        int hours = 0;
        for (int i = 0; i + 1 < n; i++) hours += (d[i] + s - 1) / s;
        int used = 100 * hours;
        return used + (100L * d[n - 1] + s - 1) / s;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        String hs = in.next();
        int dot = hs.indexOf('.');
        h = Long.parseLong(hs.substring(0, dot)) * 100 + Long.parseLong(hs.substring(dot + 1));
        d = new int[n];
        int mx = 0;
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            mx = Math.max(mx, d[i]);
        }
        int lo = 1, hi = 100 * mx, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (trip(mid) <= h) {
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
