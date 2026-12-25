import java.io.*;
import java.util.*;

public class Main {
    static long[] low = new long[400005], pending = new long[400005];
    static void build(int v, int lo, int hi, long[] cap) {
        if (lo == hi) {
            low[v] = cap[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, cap);
        build(2 * v + 1, mid + 1, hi, cap);
        low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    }
    static void take(int v, long x) {
        low[v] -= x;
        pending[v] += x;
    }
    static void push(int v) {
        if (pending[v] != 0) {
            take(2 * v, pending[v]);
            take(2 * v + 1, pending[v]);
            pending[v] = 0;
        }
    }
    static int load(int v, int lo, int hi, int l, int r, long x) {
        if (l <= lo && hi <= r && low[v] >= x) {
            take(v, x);
            return 0;
        }
        if (lo == hi) {
            low[v] = 1000000000000000000L;
            return 1;
        }
        push(v);
        int mid = (lo + hi) / 2;
        int trips = 0;
        if (l <= mid) trips += load(2 * v, lo, mid, l, r, x);
        if (r > mid) trips += load(2 * v + 1, mid + 1, hi, l, r, x);
        low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
        return trips;
    }
    static void fit(int v, int lo, int hi, int i, long c) {
        if (lo == hi) {
            low[v] = c;
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (i <= mid) fit(2 * v, lo, mid, i, c);
        else fit(2 * v + 1, mid + 1, hi, i, c);
        low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    }

    // ops[i] = (t, l, r, x): t = 1 adds load x to transformers l..r, t = 2 replaces transformer l by one of capacity r.
    static List<Long> tripCounts(int n, long[] cap, long[][] ops) {
        build(1, 1, n, cap);
        List<Long> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2], x = (int) op[3];  // viz: op
            if (t == 1) out.add((long) load(1, 1, n, l, r, x));
            else fit(1, 1, n, l, r);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] cap = new long[n];
        for (int i = 0; i < n; i++) cap[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
            if (ops[i][0] == 1) ops[i][3] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : tripCounts(n, cap, ops)) sb.append(v).append('\n');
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
