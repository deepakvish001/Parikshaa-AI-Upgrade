import java.io.*;
import java.util.*;

public class Main {
    static int[] tmp;  // one shared buffer for every merge

    // Sort a[lo..hi] and return the inversions inside it (pairs i < j with a[i] > a[j]).
    static int sortCount(int[] a, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        int inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
        int i = lo, j = mid + 1, w = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[w++] = a[i++];
            else {
                inv += mid - i + 1;  // a[i..mid] are all bigger than a[j]
                tmp[w++] = a[j++];
            }
        }
        while (i <= mid) tmp[w++] = a[i++];
        while (j <= hi) tmp[w++] = a[j++];
        for (w = lo; w <= hi; w++) a[w] = tmp[w];
        return inv;
    }

    // Ropes i < j cross exactly when p[i] > p[j]: count the inversions on a copy.
    static int countCrossings(int[] p) {
        int[] b = p.clone();
        tmp = new int[b.length];
        return sortCount(b, 0, b.length - 1);
    }

    // Change in the crossing count when the right ends of ropes x and y (0-based) are swapped.
    // Only the pair (x, y) and the ropes between x and y can change.
    static int swapDelta(int[] p, int x, int y) {
        if (x == y) return 0;
        if (x > y) { int t = x; x = y; y = t; }
        int u = p[x], v = p[y];
        int sign = (u < v) ? 1 : -1;  // u < v: the pair (x, y) starts to cross; u > v: it stops
        int lo = Math.min(u, v), hi = Math.max(u, v);
        int c = 0;
        for (int z = x + 1; z < y; z++)
            if (lo < p[z] && p[z] < hi) c++;
        int delta = sign * (1 + 2 * c);
        return delta;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        // Mistake: the counts are int. A reversed line of 10^5 ropes has 4999950000 crossings,
        // far past 2147483647, so the count wraps around.
        int total = countCrossings(p);
        StringBuilder out = new StringBuilder();
        out.append(total).append('\n');
        while (q-- > 0) {
            int x = in.nextInt() - 1, y = in.nextInt() - 1;
            total += swapDelta(p, x, y);
            int t = p[x]; p[x] = p[y]; p[y] = t;
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
