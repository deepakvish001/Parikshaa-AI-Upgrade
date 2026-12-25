import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(long t, long size, long k, long[][] lamps) {
        long width = 2 * t + 1, litTo = 0, reach = 0, used = 0;
        for (long[] p : lamps) {
            long r = t - p[1];
            if (r < 0) continue;
            long a = p[0] - r;
            if (a > litTo + 1) {
                long first = Math.max(litTo, reach) + 1;
                if (first < a) {
                    long need = (a - first + width - 1) / width;
                    used += need;
                    reach = first + need * width - 1;
                }
            }
            litTo = Math.max(litTo, p[0] + r);
        }
        long first = Math.max(litTo, reach) + 1;
        if (first <= size) used += (size - first + width) / width;
        return used <= k;
    }
    // Lamp i is in cell x[i] and starts at minute s[i]. Return the first fully lit minute.
    static long firstBrightMinute(long size, long k, long[] x, long[] s) {
        long[][] lamps = new long[x.length][];
        long least = Long.MAX_VALUE;
        for (int i = 0; i < x.length; i++) {
            lamps[i] = new long[] {x[i], s[i]};
            least = Math.min(least, s[i]);
        }
        Arrays.sort(lamps, (p, q) -> Long.compare(p[0] + p[1], q[0] + q[1]));
        long lo = 0, hi = least + size;
        while (lo < hi) {
            long mid = (lo + hi) / 2;  // viz: try
            if (enough(mid, size, k, lamps)) {
                hi = mid;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long size = in.nextLong();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] x = new long[n];
        long[] s = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            s[i] = in.nextLong();
        }
        System.out.println(firstBrightMinute(size, k, x, s));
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
