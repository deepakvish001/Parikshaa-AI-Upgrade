import java.io.*;
import java.util.*;

public class Main {
    // Plate i passes your seat at d[i], d[i] + L, ... and takes e[i] seconds. Return the finish second.
    static long lastBite(long L, long[] d, long[] e) {
        int n = d.length;
        long[] done = new long[1 << n];
        for (int mask = 1; mask < (1 << n); mask++) done[mask] = Long.MAX_VALUE;
        for (int mask = 0; mask < (1 << n); mask++) {
            long now = done[mask];
            for (int i = 0; i < n; i++) {
                if ((mask >> i & 1) != 0) continue;
                long end = now + (d[i] - now % L + L) % L + e[i];  // viz: eat
                int bigger = mask | 1 << i;
                done[bigger] = Math.min(done[bigger], end);
            }
        }
        return done[(1 << n) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong();
        long[] d = new long[n], e = new long[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextLong();
            e[i] = in.nextLong();
        }
        System.out.println(lastBite(L, d, e));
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
