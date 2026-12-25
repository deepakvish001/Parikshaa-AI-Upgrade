import java.io.*;
import java.util.*;

public class Main {
    // Return how many houses are as far from (ax, ay) as from (bx, by).
    static long tiedHouses(long w, long h, long ax, long ay, long bx, long by) {
        long keep;
        if (Math.abs(ax - bx) < Math.abs(ay - by)) {
            keep = w; w = h; h = keep;
            keep = ax; ax = ay; ay = keep;  // viz: turn
            keep = bx; bx = by; by = keep;
        }
        if (ax > bx) {
            keep = ax; ax = bx; bx = keep;  // viz: left
            keep = ay; ay = by; by = keep;
        }
        if (ay > by) {
            ay = h - ay;  // viz: flip
            by = h - by;
        }
        long dx = bx - ax, dy = by - ay;
        if ((dx - dy) % 2 != 0) return 0;
        if (dy == 0) return h + 1;  // viz: straight
        long low = ay + 1, high = h - by + 1;
        long total = 0;
        if (dx == dy) {
            total = dx - 1 + (ax + 1) * high + (w - bx + 1) * low;  // viz: corners
        } else {
            total = dy - 1 + low + high;  // viz: line
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long w = in.nextLong(), h = in.nextLong();
            long ax = in.nextLong(), ay = in.nextLong();
            long bx = in.nextLong(), by = in.nextLong();
            out.append(tiedHouses(w, h, ax, ay, bx, by)).append('\n');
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
