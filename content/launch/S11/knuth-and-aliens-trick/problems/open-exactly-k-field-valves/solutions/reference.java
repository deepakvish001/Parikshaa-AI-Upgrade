import java.io.*;
import java.util.*;

public class Main {
    static long solveFee(int n, int[] c, int[] p, int[] w, long fee, boolean unit) {
        long[] total = new long[n + 1];
        long[] slot = new long[2 * n + 2];
        int[] start = new int[n + 2];
        int[] filled = new int[n + 1];
        for (int i = 2; i <= n; i++) start[p[i] + 1]++;
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        for (int v = n; v >= 1; v--) {
            int from = start[v], have = filled[v], limit = c[v];
            long full = total[v], shorter;
            Arrays.sort(slot, from, from + have);
            int take = Math.min(have, limit);
            for (int t = 0; t < take; t++) full += slot[from + have - 1 - t];
            shorter = have >= limit ? full - slot[from + have - limit] : full;
            if (v == 1) return full;
            int up = p[v];
            total[up] += full;
            long gain = shorter + (unit ? 1 : w[v]) - fee - full;
            if (gain > 0) slot[start[up] + filled[up]++] = gain;
        }
        return 0;
    }
    // c, p, w are indexed from 1; p[i] and w[i] are for i = 2..n. Return the best gain or -1.
    static long bestFlow(int n, int k, int[] c, int[] p, int[] w) {
        if (k > solveFee(n, c, p, w, 0, true)) return -1;
        long low = -(n * 10000L + 1), high = 10001;
        while (low < high) {
            long mid = low + (high - low) / 2;
            long count = solveFee(n, c, p, w, mid, false) - solveFee(n, c, p, w, mid + 1, false);  // viz: fee
            if (count <= k) high = mid;
            else low = mid + 1;
        }
        return solveFee(n, c, p, w, low, false) + low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] c = new int[n + 1];
        int[] p = new int[n + 1];
        int[] w = new int[n + 1];
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            p[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(bestFlow(n, k, c, p, w));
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
