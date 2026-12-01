import java.io.*;
import java.util.*;

public class Main {
    static long gcdAbs(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        // After the sign fix dx is in 0..2 * 10^9 and dy in -2 * 10^9..2 * 10^9.
        final long OFF = 2000000000L, W = 4000000001L;   // key below 8.1 * 10^18
        HashSet<Long> seen = new HashSet<>(n * n + 16);   // every direction found so far, packed
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                long dx = x[j] - x[i], dy = y[j] - y[i];   // up to 2 * 10^9: needs 64 bits
                long g = gcdAbs(dx, dy);   // 0 only when the 2 posts stand at 1 point
                if (g == 0) continue;   // the same point: no wire, no direction
                dx /= g;
                dy /= g;
                if (dx < 0 || (dx == 0 && dy < 0)) {   // (dx, dy) and (-dx, -dy) are 1 direction
                    dx = -dx;
                    dy = -dy;
                }
                seen.add(dx * W + (dy + OFF));   // viz: pair
            }
        }
        System.out.println(seen.size());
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
