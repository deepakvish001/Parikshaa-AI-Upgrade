import java.io.*;
import java.util.*;

public class Main {
    static int[] up, side, sz, moved, into, eu, ev;
    static int top, parts, odd;

    static void add(int i) {
        int u = eu[i], v = ev[i], p = 0;
        while (up[u] != u) {
            p ^= side[u];
            u = up[u];
        }
        while (up[v] != v) {
            p ^= side[v];
            v = up[v];
        }
        if (u == v) {
            if (p == 0) {
                odd++;
                moved[top++] = 0;
            }
            return;
        }
        if (sz[u] < sz[v]) {
            int t = u;
            u = v;
            v = t;
        }
        up[v] = u;
        side[v] = p ^ 1;
        sz[u] += sz[v];
        parts--;
        moved[top] = v;
        into[top++] = u;
    }

    static void undo(int mark) {
        while (top > mark) {
            int v = moved[--top];
            if (v != 0) {
                up[v] = v;
                side[v] = 0;
                sz[into[top]] -= sz[v];
                parts++;
            } else {
                odd--;
            }
        }
    }

    static void firstEnds(int[] found, boolean wantOdd, int a, int b, int lo, int hi) {
        if (a > b) return;
        int m = eu.length, mid = (a + b) / 2;
        int start = top;
        for (int i = mid; i < Math.min(b + 1, lo); i++) add(i);
        int end = Math.max(lo, mid);
        while (end < m) {
            add(end);
            if (wantOdd ? odd > 0 : parts == 1) break;
            end++;
        }
        found[mid] = end;  // viz: found
        undo(start);
        for (int i = mid; i < Math.min(b + 1, lo); i++) add(i);
        firstEnds(found, wantOdd, a, mid - 1, lo, end);
        undo(start);
        for (int i = Math.max(lo, b + 1); i < end; i++) add(i);
        firstEnds(found, wantOdd, mid + 1, b, end, hi);
        undo(start);
    }
    // cable i joins a[i] and b[i], in log order. Return the number of good runs.
    static long countRuns(int n, int[] a, int[] b) {
        int m = a.length;
        eu = a;
        ev = b;
        up = new int[n + 1];
        side = new int[n + 1];
        sz = new int[n + 1];
        moved = new int[2 * m + 5];
        into = new int[2 * m + 5];
        top = 0;
        parts = n;
        odd = 0;
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            sz[i] = 1;
        }
        int[] joined = new int[m], broken = new int[m];
        firstEnds(joined, false, 0, m - 1, 0, m);
        firstEnds(broken, true, 0, m - 1, 0, m);
        long good = 0;
        for (int l = 0; l < m; l++) good += Math.max(0, broken[l] - joined[l]);
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(countRuns(n, a, b));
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
