import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] v, int x) {
        int lo = 0, hi = v.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (v[mid] < x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    // house i is at (xs[i], ys[i]); question j is the van (vx[j], vy[j]) with range ds[j].
    static int[] reachable(int[] xs, int[] ys, int[] vx, int[] vy, int[] ds) {
        int n = xs.length, q = ds.length;
        long[] houses = new long[n], events = new long[2 * q];
        int[] values = new int[n], tree = new int[n + 1], answer = new int[q], low = new int[q], high = new int[q];
        for (int i = 0; i < n; i++) {
            values[i] = xs[i] - ys[i];
            houses[i] = (xs[i] + ys[i]) * 100000L + i;
        }
        Arrays.sort(houses);
        Arrays.sort(values);
        for (int j = 0; j < q; j++) {
            int u = vx[j] + vy[j], v = vx[j] - vy[j];
            low[j] = below(values, v - ds[j]);
            high[j] = below(values, v + ds[j] + 1);
            events[2 * j] = (u + ds[j]) * 100000L + 2 * j;
            events[2 * j + 1] = (u - ds[j] - 1) * 100000L + 2 * j + 1;
        }
        Arrays.sort(events);
        int used = 0;
        for (long key : events) {
            int tag = (int) Math.floorMod(key, 100000L);
            long edge = Math.floorDiv(key, 100000L);
            while (used < n && houses[used] / 100000L <= edge) {
                int h = (int) (houses[used] % 100000L);
                int i = below(values, xs[h] - ys[h]) + 1;  // viz: house
                for (; i <= n; i += i & -i) tree[i]++;
                used++;
            }
            int j = tag / 2, inside = 0;
            for (int i = high[j]; i > 0; i -= i & -i) inside += tree[i];
            for (int i = low[j]; i > 0; i -= i & -i) inside -= tree[i];
            answer[j] += tag % 2 == 0 ? inside : -inside;  // viz: edge
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] xs = new int[n], ys = new int[n], vx = new int[q], vy = new int[q], ds = new int[q];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextInt();
            ys[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            vx[i] = in.nextInt();
            vy[i] = in.nextInt();
            ds[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : reachable(xs, ys, vx, vy, ds)) sb.append(x).append('\n');
        System.out.print(sb);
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
