import java.io.*;
import java.util.*;

public class Main {
    static int[] d, line, side, free, once, near, after;
    static long total = 0;

    // how many of the first size boreholes of the stack are shallower than depth
    static int below(int[] stack, int size, int depth) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (d[stack[mid]] < depth) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // afterwards line[lo..hi-1] holds the places lo..hi-1 from the shallowest to the deepest
    static void solve(int lo, int hi) {
        if (hi - lo < 2) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        solve(mid, hi);
        for (int a = lo, b = mid, k = lo; k < hi; k++) {
            if (b == hi || (a < mid && d[line[a]] < d[line[b]])) side[k] = line[a++];
            else side[k] = line[b++];
        }
        System.arraycopy(side, lo, line, lo, hi - lo);
        if (hi - lo < 3) return;
        // free, once: the west boreholes with 0 and with 1 west blocker so far
        // near, after: the east ones that the next east borehole may see with 0 and with 1 borehole between
        int f = 0, o = 0, e = 0, a = 0;
        for (int k = lo; k < hi; k++) {
            int i = line[k];
            if (i < mid) {
                while (o > 0 && once[o - 1] < i) o--;
                int cut = f;
                while (cut > 0 && free[cut - 1] < i) cut--;
                for (int s = cut; s < f; s++) once[o++] = free[s];
                free[cut] = i;
                f = cut + 1;
            } else {
                while (a > 0 && after[a - 1] > i) a--;
                int cut = e;
                while (cut > 0 && near[cut - 1] > i) cut--;
                int first = cut > 0 ? d[near[cut - 1]] : 0;
                int second = cut > 1 ? d[near[cut - 2]] : 0;
                if (a > 0) second = Math.max(second, d[after[a - 1]]);
                long oneEast = below(free, f, first) - below(free, f, second);
                long oneWest = o - below(once, o, first);
                total += oneEast + oneWest;  // viz: pair
                for (int s = cut; s < e; s++) after[a++] = near[s];
                near[cut] = i;
                e = cut + 1;
            }
        }
    }

    // depths[i] is the depth of the i-th borehole from the west. Return the number of pairs.
    static long countPairs(int[] depths) {
        d = depths;
        int n = d.length;
        line = new int[n];
        for (int i = 0; i < n; i++) line[i] = i;
        side = new int[n];
        free = new int[n];
        once = new int[n];
        near = new int[n];
        after = new int[n];
        solve(0, n);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] depths = new int[n];
        for (int i = 0; i < n; i++) depths[i] = in.nextInt();
        System.out.println(countPairs(depths));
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
