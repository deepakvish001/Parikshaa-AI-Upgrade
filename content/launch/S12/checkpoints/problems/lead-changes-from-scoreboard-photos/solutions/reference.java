import java.io.*;
import java.util.*;

public class Main {
    // most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left
    static long swings(long d, int last, long up, long down) {
        int other = -last;
        long need = Math.abs(d + last);
        long have = other == 1 ? up : down;
        if (have < need) return 0;
        long first = (have - need) / 2;
        long second = (other == 1 ? down : up) / 2;
        return 1 + (second <= first ? 2 * second : 2 * first + 1);
    }

    static void relax(long[] next, long margin, int leader, long u, long v, long c, long p, long q) {
        long k = swings(margin, leader, u, v);
        int end = k % 2 == 0 ? leader : -leader;
        if (p != q) end = p > q ? 1 : -1;
        next[end + 1] = Math.max(next[end + 1], c + k);  // viz: gap
    }

    // a[i], b[i] are the votes in photo i. Return the most lead changes, or -1.
    static long maxLeadChanges(long[] a, long[] b) {
        long[][] photos = new long[a.length][];
        for (int i = 0; i < a.length; i++) photos[i] = new long[] {a[i] + b[i], a[i]};
        Arrays.sort(photos, (s, t) -> s[0] != t[0] ? Long.compare(s[0], t[0]) : Long.compare(s[1], t[1]));
        long x = 0, y = 0;
        long[] best = {-1, 0, -1};
        for (long[] photo : photos) {
            long p = photo[1], q = photo[0] - photo[1];
            long up = p - x, down = q - y;
            if (up < 0 || down < 0) return -1;
            if (up + down == 0) continue;
            long[] next = {-1, -1, -1};
            for (int last = -1; last <= 1; last++) {
                long count = best[last + 1];
                if (count < 0) continue;
                if (last != 0) {
                    relax(next, x - y, last, up, down, count, p, q);
                } else {
                    if (up > 0) relax(next, 1, 1, up - 1, down, count, p, q);
                    if (down > 0) relax(next, -1, -1, up, down - 1, count, p, q);
                }
            }
            best = next;
            x = p;
            y = q;
        }
        return Math.max(best[0], Math.max(best[1], best[2]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long[] b = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        System.out.println(maxLeadChanges(a, b));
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
