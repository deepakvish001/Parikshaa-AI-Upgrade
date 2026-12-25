import java.io.*;
import java.util.*;

public class Main {
    // pairs (p, q) with p, q >= 0 and p + q <= m
    static long triangle(long m) {
        if (m < 0) return 0;
        long a = m + 1, b = m + 2;
        return a % 2 == 0 ? (a / 2) * b : a * (b / 2);
    }

    static long upto(long s, long lx, long ly, long w, long h) {
        long m = s - lx - ly;
        return triangle(m) - triangle(m - w) - triangle(m - h) + triangle(m - w - h);
    }

    static long cellsForAll(int n, long[] x, long[] y, long[] r) {
        long big = 10000000000L;
        long lx = -big, ly = -big, ls = -big, hx = big, hy = big, hs = big;
        for (int i = 0; i < n; i++) {
            lx = Math.max(lx, x[i] - r[i]); hx = Math.min(hx, x[i] + r[i]);  // viz: guard
            ly = Math.max(ly, y[i] - r[i]); hy = Math.min(hy, y[i] + r[i]);
            ls = Math.max(ls, x[i] + y[i] - r[i]); hs = Math.min(hs, x[i] + y[i] + r[i]);
        }
        if (lx > hx || ly > hy || ls > hs) return 0;
        long w = hx - lx + 1, h = hy - ly + 1;
        long low = upto(ls - 1, lx, ly, w, h);  // viz: low
        return upto(hs, lx, ly, w, h) - low;  // viz: high
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n], r = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(cellsForAll(n, x, y, r));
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
