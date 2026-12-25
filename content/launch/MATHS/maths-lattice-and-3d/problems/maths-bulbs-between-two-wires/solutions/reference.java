import java.io.*;
import java.util.*;

public class Main {
    static long floorSum(long n, long m, long a, long b) {
        long total = 0;
        while (n > 0) {
            total += Math.floorDiv(a, m) * (n * (n - 1) / 2) + Math.floorDiv(b, m) * n;  // viz: reduce
            a = Math.floorMod(a, m);
            b = Math.floorMod(b, m);
            long high = a * n + b;
            if (high < m) break;
            n = high / m;
            b = high % m;
            long t = m;
            m = a;
            a = t;
        }
        return total;
    }

    static long block(long start, long end, long ua, long ub, long uc, long la, long lb, long lc) {
        long size = end - start;
        if (size <= 0) return 0;
        return floorSum(size, uc, ua, ua * start + ub) + floorSum(size, lc, -la, -(la * start + lb)) + size;
    }

    // Return the number of lit bulbs in columns 0..n.
    static long countBulbs(long n, long a, long b, long c, long d, long e, long f) {
        long p = a * f - d * c;
        long s = b * f - e * c;
        if (p > 0) {
            long cut = Math.min(Math.max(-Math.floorDiv(s, p), 0L), n + 1);
            return block(0, cut, d, e, f, a, b, c) + block(cut, n + 1, a, b, c, d, e, f);
        }
        if (p < 0) {
            long cut = Math.min(Math.max(Math.floorDiv(s, -p) + 1, 0L), n + 1);
            return block(0, cut, a, b, c, d, e, f) + block(cut, n + 1, d, e, f, a, b, c);
        }
        if (s >= 0) return block(0, n + 1, a, b, c, d, e, f);
        return block(0, n + 1, d, e, f, a, b, c);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < T; t++) {
            long n = in.nextLong(), a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            long d = in.nextLong(), e = in.nextLong(), f = in.nextLong();
            out.append(countBulbs(n, a, b, c, d, e, f)).append('\n');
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
