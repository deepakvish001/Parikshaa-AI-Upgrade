import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long inverseOf(long a, long m) {
        long old = a % m, cur = m, x = 1, y = 0;
        while (cur != 0) {
            long q = old / cur, r = old - q * cur, z = x - q * y;
            old = cur;
            cur = r;
            x = y;
            y = z;
        }
        return Math.floorMod(x, m);
    }

    // Return the earliest handover minute, or -1.
    static long firstHandover(long s, long a, long t, long b, long d) {
        long g = gcdOf(a, b), step = b / g;
        long inv = step > 1 ? inverseOf(a / g, step) : 0;
        long best = -1;
        for (long diff = -d + Math.floorMod(s - t + d, g); diff <= d; diff += g) {
            long need = t + diff - s;
            long i = Math.floorMod(need / g, step) * inv % step;  // viz: solve
            long low = need > 0 ? (need + a - 1) / a : 0;
            if (i < low) i += (low - i + step - 1) / step * step;
            long x = s + i * a;
            long later = Math.max(x, x - diff);
            if (best < 0 || later < best) best = later;  // viz: better
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long s = in.nextLong(), a = in.nextLong(), t = in.nextLong(), b = in.nextLong(), d = in.nextLong();
            out.append(firstHandover(s, a, t, b, d)).append('\n');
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
