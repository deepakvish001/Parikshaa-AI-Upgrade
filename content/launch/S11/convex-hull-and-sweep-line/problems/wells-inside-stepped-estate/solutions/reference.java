import java.io.*;
import java.util.*;

public class Main {
    // A wall piece as {line, from, to}, sorted by line and then by start.
    static boolean touches(long[][] walls, long line, long v) {
        int lo = 0, hi = walls.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (walls[mid][0] < line || (walls[mid][0] == line && walls[mid][1] <= v)) lo = mid + 1;
            else hi = mid;
        }
        return lo > 0 && walls[lo - 1][0] == line && v <= walls[lo - 1][2];
    }

    static int upTo(long[] values, int size, long v) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] <= v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int[] placeWells(long[] xs, long[] ys, long[] wx, long[] wy) {
        int n = xs.length, q = wx.length, half = n / 2;
        long[][] across = new long[half][], along = new long[half][], events = new long[n][];
        int a = 0, b = 0;
        for (int i = 0; i < n; i++) {
            int p = (i + n - 1) % n;
            if (ys[p] == ys[i]) {
                long lo = Math.min(xs[p], xs[i]), hi = Math.max(xs[p], xs[i]);
                across[a] = new long[] {ys[i], lo, hi};
                events[2 * a] = new long[] {lo, ys[i], 1};
                events[2 * a + 1] = new long[] {hi, ys[i], -1};
                a++;
            } else {
                along[b++] = new long[] {xs[i], Math.min(ys[p], ys[i]), Math.max(ys[p], ys[i])};
            }
        }
        java.util.Comparator<long[]> byTwo = (u, v) -> u[0] != v[0] ? Long.compare(u[0], v[0]) : Long.compare(u[1], v[1]);
        java.util.Arrays.sort(across, byTwo);
        java.util.Arrays.sort(along, byTwo);
        java.util.Arrays.sort(events, byTwo);
        long[] levels = new long[half];
        int size = 0;
        for (long[] wall : across)
            if (size == 0 || levels[size - 1] != wall[0]) levels[size++] = wall[0];
        long[][] order = new long[q][];
        for (int k = 0; k < q; k++) order[k] = new long[] {wx[k], k};
        java.util.Arrays.sort(order, byTwo);
        int[] tree = new int[size + 1], result = new int[q];
        int total = 0, done = 0;
        for (long[] next : order) {
            int w = (int) next[1];
            long x = wx[w], y = wy[w];
            while (done < n && events[done][0] <= x) {
                int sign = (int) events[done][2];
                total += sign;
                for (int at = upTo(levels, size, events[done][1]); at <= size; at += at & -at) tree[at] += sign;
                done++;
            }
            if (touches(across, y, x) || touches(along, x, y)) {
                result[w] = 1;
                continue;
            }
            int below = 0;
            for (int at = upTo(levels, size, y); at > 0; at -= at & -at) below += tree[at];
            result[w] = (total - below) % 2 != 0 ? 2 : 0;  // viz: well
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] xs = new long[n], ys = new long[n], wx = new long[q], wy = new long[q];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) {
            wx[i] = in.nextLong();
            wy[i] = in.nextLong();
        }
        String[] words = {"OUT", "ON", "IN"};
        StringBuilder out = new StringBuilder();
        for (int value : placeWells(xs, ys, wx, wy)) out.append(words[value]).append('\n');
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
