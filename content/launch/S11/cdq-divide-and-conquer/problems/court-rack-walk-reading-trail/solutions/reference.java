import java.io.*;
import java.util.*;

public class Main {
    static int[] v, r, w, pos;
    static long c;
    static int k;
    static long[] total, low, high;
    static final long NONE = -(1L << 60);

    static void solve(int lo, int hi) {
        if (hi - lo == 1) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        long[] left = byClaim(lo, mid), right = byClaim(mid, hi);
        int p = 0;
        for (long key : right) {
            int i = (int) (key & 0xfffff);
            for (; p < left.length && v[(int) (left[p] & 0xfffff)] <= v[i]; p++) {
                int j = (int) (left[p] & 0xfffff);
                long up = total[j] + c * r[j], down = total[j] - c * r[j];
                for (int x = pos[j]; x < k; x += x & -x) low[x] = Math.max(low[x], up);
                for (int x = k - pos[j]; x < k; x += x & -x) high[x] = Math.max(high[x], down);
            }
            long a = NONE, b = NONE;
            for (int x = pos[i]; x > 0; x &= x - 1) a = Math.max(a, low[x]);
            for (int x = k - pos[i]; x > 0; x &= x - 1) b = Math.max(b, high[x]);
            total[i] = Math.max(total[i], w[i] + Math.max(a - c * r[i], b + c * r[i]));  // viz: file
        }
        for (int q = 0; q < p; q++) {
            int j = (int) (left[q] & 0xfffff);
            for (int x = pos[j]; x < k; x += x & -x) low[x] = NONE;
            for (int x = k - pos[j]; x < k; x += x & -x) high[x] = NONE;
        }
        solve(mid, hi);
    }

    static long[] byClaim(int lo, int hi) {
        long[] keys = new long[hi - lo];
        for (int i = lo; i < hi; i++) keys[i - lo] = ((long) v[i] << 20) | i;
        Arrays.sort(keys);
        return keys;
    }
    // v, r, w: claim value, rack and marks of each file, in register order.
    static long bestTrail(int[] claims, int[] rackOf, int[] marks, int cost) {
        v = claims;
        r = rackOf;
        w = marks;
        c = cost;
        int n = v.length;
        int[] racks = r.clone();
        Arrays.sort(racks);
        int m = 0;
        for (int i = 0; i < n; i++) if (m == 0 || racks[m - 1] != racks[i]) racks[m++] = racks[i];
        k = m + 1;
        pos = new int[n];
        total = new long[n];
        low = new long[k];
        high = new long[k];
        Arrays.fill(low, NONE);
        Arrays.fill(high, NONE);
        for (int i = 0; i < n; i++) {
            pos[i] = Arrays.binarySearch(racks, 0, m, r[i]) + 1;
            total[i] = w[i];
        }
        solve(0, n);
        long best = 0;
        for (long t : total) best = Math.max(best, t);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), cost = in.nextInt();
        int[] claims = new int[n], rackOf = new int[n], marks = new int[n];
        for (int i = 0; i < n; i++) {
            claims[i] = in.nextInt();
            rackOf[i] = in.nextInt();
            marks[i] = in.nextInt();
        }
        System.out.println(bestTrail(claims, rackOf, marks, cost));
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
