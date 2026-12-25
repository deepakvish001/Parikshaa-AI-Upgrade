import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(long t, int n, long[] x, long[] w) {
        long left = 0, here = x[0];
        for (int j = 0; j < n; j++) {
            long room = w[j] * t - left;
            if (room < 0) return false;
            long used = Math.min(room, here);
            left = here - used;
            here = j + 1 < n ? x[j + 1] - Math.min(room - used, x[j + 1]) : 0;
        }
        return left == 0;
    }

    static long leastMinutes(int n, long[] x, long[] w) {
        long lo = 0, hi = 0;
        for (long v : x) hi += v;
        if (!enough(hi, n, x, w)) return -1;
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (enough(mid, n, x, w)) {
                hi = mid;  // viz: try
            } else {
                lo = mid + 1;  // viz: more
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], w = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(leastMinutes(n, x, w));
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
