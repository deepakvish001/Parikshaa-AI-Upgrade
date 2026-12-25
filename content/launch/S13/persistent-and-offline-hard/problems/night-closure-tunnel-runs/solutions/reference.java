import java.io.*;
import java.util.*;

public class Main {
    static int[] up, many, hung, a, b;
    static boolean[] front, back;
    static int joins = 0, limit;
    static long total = 0;

    static boolean join(int i) {
        int x = a[i], y = b[i];
        while (up[x] != x) x = up[x];
        while (up[y] != y) y = up[y];
        if (x == y) return false;
        if (many[x] > many[y]) {
            int t = x;
            x = y;
            y = t;
        }
        up[x] = y;
        many[y] += many[x];
        hung[joins++] = x;
        return true;
    }

    static void undo(int mark) {
        while (joins > mark) {
            int x = hung[--joins];
            many[up[x]] -= many[x];
            up[x] = x;
        }
    }

    // open now: the tunnels before lo and after last; no l in lo..hi has a safe r above last
    static void solve(int lo, int hi, int last) {
        if (lo > hi) return;
        if (joins >= limit) {
            total += (long) (hi - lo + 1) * (2L * last - lo - hi + 2) / 2;
            return;
        }
        int mark = joins, mid = (lo + hi) / 2, r = last;
        for (int i = lo; i < mid; i++) if (front[i]) join(i);
        while (joins < limit) {
            if (back[r]) join(r);
            r--;
        }
        total += r - mid + 1;  // viz: best
        undo(mark);
        for (int i = r + 1; i <= last; i++) if (back[i]) join(i);
        solve(lo, mid - 1, r);
        undo(mark);
        for (int i = lo; i <= mid; i++) if (front[i]) join(i);
        solve(mid + 1, hi, last);
        undo(mark);
    }

    // tunnels[i - 1] = {a, b} of tunnel i. Return the number of safe runs.
    static long countRuns(int n, int k, int[][] tunnels) {
        int m = tunnels.length;
        a = new int[m + 1];
        b = new int[m + 1];
        for (int i = 1; i <= m; i++) {
            a[i] = tunnels[i - 1][0];
            b[i] = tunnels[i - 1][1];
        }
        up = new int[n + 1];
        many = new int[n + 1];
        hung = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            many[i] = 1;
        }
        // front, back: the tunnels that join two groups when they are opened from the first or from the last one on
        front = new boolean[m + 1];
        back = new boolean[m + 1];
        for (int i = 1; i <= m; i++) front[i] = join(i);
        if (n - joins > k) return 0;
        undo(0);
        for (int i = m; i >= 1; i--) back[i] = join(i);
        undo(0);
        limit = n - k;  // at most k groups means at least this many joins
        solve(1, m, m);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] tunnels = new int[m][2];
        for (int[] t : tunnels) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        System.out.println(countRuns(n, k, tunnels));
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
