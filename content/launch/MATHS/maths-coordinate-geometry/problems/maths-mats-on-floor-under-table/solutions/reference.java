import java.io.*;
import java.util.*;

public class Main {
    static long[] overlap(long[] p, long[] q) {
        long x1 = Math.max(p[0], q[0]), y1 = Math.max(p[1], q[1]);
        return new long[] {x1, y1, Math.max(x1, Math.min(p[2], q[2])), Math.max(y1, Math.min(p[3], q[3]))};
    }

    static long areaOf(long[] r) {
        return (r[2] - r[0]) * (r[3] - r[1]);
    }

    // Each rectangle is {x1, y1, x2, y2}. Return the visible mat area.
    static long visibleArea(long[] a, long[] b, long[] table) {
        long[] ab = overlap(a, b);
        long[] terms = {areaOf(a), areaOf(b), -areaOf(ab), -areaOf(overlap(a, table)), -areaOf(overlap(b, table)),
                areaOf(overlap(ab, table))};
        long total = 0;
        for (long term : terms) {
            total += term;  // viz: term
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long[][] r = new long[3][4];
            for (long[] p : r)
                for (int i = 0; i < 4; i++) p[i] = in.nextLong();
            out.append(visibleArea(r[0], r[1], r[2])).append('\n');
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
