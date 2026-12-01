import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long h;
    static long[] d;

    // Hundredths of an hour from the start to the last station at speed s.
    // It stops early once the time passes h: then the exact value no longer matters.
    static long trip(long s) {
        long hours = 0;
        for (int i = 0; i + 1 < n; i++) {
            hours += (d[i] + s - 1) / s;   // the leg ends, then wait for the next whole hour
            if (100 * hours > h) return h + 1;
        }
        return 100 * hours + (100 * d[n - 1] + s - 1) / s;   // the last leg: no wait after it
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        String hs = in.next();
        int dot = hs.indexOf('.');
        h = Long.parseLong(hs.substring(0, dot)) * 100 + Long.parseLong(hs.substring(dot + 1));   // H in hundredths
        d = new long[n];
        long mx = 0;
        for (int i = 0; i < n; i++) {
            d[i] = in.nextLong();
            mx = Math.max(mx, d[i]);
        }
        long lo = 1, hi = 100 * mx, ans = -1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long t = trip(mid);
            if (t <= h) {
                ans = mid;   // viz: yes
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: no
            }
        }
        System.out.println(ans);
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
