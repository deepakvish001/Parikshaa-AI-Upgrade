import java.io.*;
import java.util.*;

public class Main {
    static int halfOf(long[] a) {
        return a[1] < 0 || (a[1] == 0 && a[0] < 0) ? 1 : 0;
    }

    static int order(long[] a, long[] b) {
        if (a[2] != b[2]) return a[2] < b[2] ? -1 : 1;
        int ha = halfOf(a), hb = halfOf(b);
        if (ha != hb) return ha - hb;
        long cross = a[0] * b[1] - a[1] * b[0];
        return cross > 0 ? -1 : cross < 0 ? 1 : 0;
    }

    static Integer[] sorted(int size, long[][] key) {
        Integer[] out = new Integer[size];
        for (int i = 0; i < size; i++) out[i] = i;
        Arrays.sort(out, (a, b) -> order(key[a], key[b]));
        return out;
    }
    // (c, d) gives the width of the view; snakes[i] = {x1, y1, x2, y2}. Return the largest count.
    static int bestView(int c, int d, int[][] snakes) {
        int n = snakes.length;
        long[][] begins = new long[2 * n][], ends = new long[2 * n][], far = new long[n][];
        for (int i = 0; i < n; i++) {
            long x1 = snakes[i][0], y1 = snakes[i][1], x2 = snakes[i][2], y2 = snakes[i][3];
            if (x1 * y2 - y1 * x2 < 0) {
                long s = x1;
                x1 = x2;
                x2 = s;
                s = y1;
                y1 = y2;
                y2 = s;
            }
            long[] s = {x1, y1, 0}, e = {x2, y2, 0}, f = {x1 * c - y1 * d, x1 * d + y1 * c, 0};
            if (order(e, s) < 0) e[2] = 1;
            if (order(f, s) < 0) f[2] = 1;
            begins[i] = s;
            ends[i] = e;
            far[i] = f;
            begins[n + i] = new long[] {s[0], s[1], s[2] + 1};
            ends[n + i] = new long[] {e[0], e[1], e[2] + 1};
        }
        Integer[] byStart = sorted(2 * n, begins), byEnd = sorted(2 * n, ends), mine = sorted(n, begins);
        int[] state = new int[2 * n];
        int best = 0, seen = 0, gone = 0, come = 0;
        for (int i : mine) {
            while (gone < 2 * n && order(begins[byStart[gone]], begins[i]) < 0) {
                int j = byStart[gone++];
                if (state[j] == 1) seen--;
                state[j] = 2;
            }
            while (come < 2 * n && order(ends[byEnd[come]], far[i]) <= 0) {
                int j = byEnd[come++];
                if (state[j] == 0) {
                    state[j] = 1;
                    seen++;
                }
            }
            best = Math.max(best, seen);  // viz: view
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt(), d = in.nextInt();
        int[][] snakes = new int[n][4];
        for (int[] s : snakes)
            for (int j = 0; j < 4; j++) s[j] = in.nextInt();
        System.out.println(bestView(c, d, snakes));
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
