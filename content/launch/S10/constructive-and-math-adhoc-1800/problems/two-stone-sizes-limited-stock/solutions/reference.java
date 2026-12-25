import java.io.*;
import java.util.*;

public class Main {
    static long inverse(long x, long m) {
        long old = x % m, cur = m, u = 1, v = 0;
        while (cur != 0) {
            long q = old / cur, t = old - q * cur;
            old = cur;
            cur = t;
            t = u - q * v;
            u = v;
            v = t;
        }
        return Math.floorMod(u, m);
    }

    static long[] stonesNeeded(long a, long b, long p, long s, long[] loads) {
        long g = a, h = b;
        while (h != 0) {
            long t = g % h;
            g = h;
            h = t;
        }
        long step = b / g, inv = inverse(a / g, step);
        long[] out = new long[loads.length];
        for (int i = 0; i < loads.length; i++) {
            long w = loads[i], best = -1;
            if (w % g == 0) {
                long x0 = (w / g) % step * inv % step;
                long left = Math.max(-p, -Math.floorDiv(b * s - w, a));
                long right = Math.min(p, Math.floorDiv(w + b * s, a));
                long first = left + Math.floorMod(x0 - left, step);
                long last = right - Math.floorMod(right - x0, step);
                if (first <= last) {
                    long near0 = -Math.floorMod(-x0, step), near1 = w / a - Math.floorMod(w / a - x0, step);
                    for (long spot : new long[] {first, last, near0, near0 + step, near1, near1 + step}) {
                        long x = Math.min(Math.max(spot, first), last);
                        long stones = Math.abs(x) + Math.abs((w - a * x) / b);
                        if (best < 0 || stones < best) best = stones;
                    }
                }
            }
            out[i] = best;  // viz: serve
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long a = in.nextLong(), b = in.nextLong(), p = in.nextLong(), s = in.nextLong();
        long[] loads = new long[n];
        for (int i = 0; i < n; i++) loads[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : stonesNeeded(a, b, p, s, loads)) out.append(x).append(' ');
        System.out.println(out);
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
