import java.io.*;
import java.util.*;

public class Main {
    static long[] step, low;

    static void pull(int x) {
        step[x] = step[2 * x] + step[2 * x + 1];
        low[x] = Math.min(low[2 * x], step[2 * x] + low[2 * x + 1]);
    }

    static void change(int x, long more) {
        step[x] += more;
        low[x] += more;
        for (x /= 2; x > 0; x /= 2) pull(x);
    }

    // p and d are 0-based. Return the list of order numbers (from 1), or an empty one if there is none.
    static int[] servingList(int n, int[] p, int[] d) {
        final long FAR = 1L << 40;  // slack of an order that is packed already
        final int NONE = n + 1;
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long) d[i] * n + i;
        Arrays.sort(keys);
        int size = 1;
        while (size < n + 1) size *= 2;
        // The slack of place x is the sum of step[0..x] minus the time of now.
        step = new long[2 * size];
        low = new long[2 * size];
        int[][] small = new int[4][2 * size];  // smallest waiting number, by packing time
        for (int[] row : small) Arrays.fill(row, NONE);
        int[] place = new int[n];
        long total = 0, before = 0;
        for (int x = 0; x < n; x++) {
            int i = (int) (keys[x] % n);
            total += p[i];
            if (total > d[i]) return new int[0];
            place[i] = x;
            step[size + x] = low[size + x] = d[i] - before - p[i];
            before = d[i];
            small[p[i]][size + x] = i + 1;
        }
        for (int x = size - 1; x > 0; x--) {
            pull(x);
            for (int t = 1; t <= 3; t++) small[t][x] = Math.min(small[t][2 * x], small[t][2 * x + 1]);
        }
        int[] order = new int[n];
        long now = 0;
        for (int round = 0; round < n; round++) {
            int best = NONE;
            for (int t = 1; t <= 3; t++) {
                if (low[1] >= now + t) {
                    best = Math.min(best, small[t][1]);
                    continue;
                }
                int x = 1;
                long done = 0;
                while (x < size) {
                    x *= 2;
                    if (done + low[x] >= now + t) {  // the whole left half has enough slack
                        done += step[x];
                        best = Math.min(best, small[t][x]);
                        x++;
                    }
                }
                best = Math.min(best, small[t][x]);
            }
            int i = best - 1;
            now += p[i];
            order[round] = best;  // viz: pack
            int[] own = small[p[i]];
            int leaf = size + place[i];
            own[leaf] = NONE;
            for (int x = leaf / 2; x > 0; x /= 2) own[x] = Math.min(own[2 * x], own[2 * x + 1]);
            change(leaf, p[i] + FAR);
            change(leaf + 1, -FAR);
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        int[] order = servingList(n, p, d);
        StringBuilder out = new StringBuilder();
        for (int i : order) out.append(i).append(' ');
        System.out.println(order.length == 0 ? "-1" : out.toString().trim());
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
