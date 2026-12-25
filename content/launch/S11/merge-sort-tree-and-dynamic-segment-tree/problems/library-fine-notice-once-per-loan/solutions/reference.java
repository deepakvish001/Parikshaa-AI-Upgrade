import java.io.*;
import java.util.*;

public class Main {
    static final long GONE = (long) 4e18;
    static int sz;
    static long[] low, lazy;

    static void pushDown(int v) {
        if (lazy[v] == 0) return;
        for (int c = 2 * v; c <= 2 * v + 1; c++) {
            low[c] -= lazy[v];
            lazy[c] += lazy[v];
        }
        lazy[v] = 0;
    }

    static int sweep(int v) {
        if (low[v] > 0) return 0;
        if (v >= sz) {
            low[v] = GONE;  // viz: late
            return 1;
        }
        pushDown(v);
        int found = sweep(2 * v);
        found += sweep(2 * v + 1);
        low[v] = Math.min(low[2 * v], low[2 * v + 1]);
        return found;
    }

    static int takeDays(int v, int lo, int hi, int l, int r, int d) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) {
            low[v] -= d;
            lazy[v] += d;
            return sweep(v);
        }
        pushDown(v);
        int mid = (lo + hi) / 2;
        int found = takeDays(2 * v, lo, mid, l, r, d);
        found += takeDays(2 * v + 1, mid + 1, hi, l, r, d);
        low[v] = Math.min(low[2 * v], low[2 * v + 1]);
        return found;
    }

    static void issueAgain(int i, int d) {
        int v = sz + i - 1;
        for (int shift = Integer.numberOfTrailingZeros(sz); shift > 0; shift--) pushDown(v >> shift);
        low[v] = d;  // viz: again
        for (v /= 2; v > 0; v /= 2) low[v] = Math.min(low[2 * v], low[2 * v + 1]);
    }

    // events[k] is {1, l, r, d} or {2, i, d, 0}. Return the count of every event of type 1.
    static List<Integer> overdueNotices(int n, int[] days, int[][] events) {
        sz = 1;
        while (sz < n) sz *= 2;
        low = new long[2 * sz];
        lazy = new long[2 * sz];
        Arrays.fill(low, GONE);
        for (int i = 0; i < n; i++) low[sz + i] = days[i];
        for (int v = sz - 1; v > 0; v--) low[v] = Math.min(low[2 * v], low[2 * v + 1]);
        List<Integer> out = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) out.add(takeDays(1, 1, sz, e[1], e[2], e[3]));
            else issueAgain(e[1], e[2]);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.nextInt();
            if (e[0] == 1) e[3] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : overdueNotices(n, days, events)) sb.append(x).append('\n');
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
