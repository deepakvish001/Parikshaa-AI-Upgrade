import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long modinv(long a, long m) {
        long r0 = a % m, r1 = m, s0 = 1, s1 = 0;
        while (r1 != 0) {
            long q = r0 / r1, t = r0 - q * r1;
            r0 = r1;
            r1 = t;
            t = s0 - q * s1;
            s0 = s1;
            s1 = t;
        }
        return (s0 % m + m) % m;
    }

    // Return {d, x}: the smallest distance, then the smallest mango position with it.
    static long[] closestTrees(long p, long r1, long q, long r2) {
        long g = gcdOf(p, q);
        long e = Math.floorMod(r2 - r1, g);
        long d = Math.min(e, g - e);  // viz: gap
        long step = q / g;
        long every = p * step;
        long inv = modinv(p / g, step);
        long best = -1;
        for (long delta : new long[] {d, -d}) {
            long want = r2 - delta - r1;  // viz: try
            if (want % g != 0) continue;
            long x = r1 + p * (Math.floorMod(want / g, step) * inv % step);
            if (x + delta < 0) x += every;
            if (best < 0 || x < best) {
                best = x;  // viz: keep
            }
        }
        return new long[] {d, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long p = in.nextLong(), r1 = in.nextLong(), q = in.nextLong(), r2 = in.nextLong();
            long[] answer = closestTrees(p, r1, q, r2);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');  // viz: done
        }
        System.out.print(out);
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
