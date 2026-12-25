import java.io.*;
import java.util.*;

public class Main {
    static long[] base = new long[400005], flow = new long[400005], heat = new long[400005], pending = new long[400005];
    static void pull(int v) {
        flow[v] = flow[2 * v] + flow[2 * v + 1];
        heat[v] = heat[2 * v] + heat[2 * v + 1];
    }
    static void build(int v, int lo, int hi, long[] res, long[] cur) {
        if (lo == hi) {
            base[v] = res[lo - 1];
            flow[v] = res[lo - 1] * cur[lo - 1];
            heat[v] = flow[v] * cur[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, res, cur);
        build(2 * v + 1, mid + 1, hi, res, cur);
        base[v] = base[2 * v] + base[2 * v + 1];
        pull(v);
    }
    static void change(int v, long x) {
        heat[v] += 2 * x * flow[v] + x * x * base[v];
        flow[v] += x * base[v];
        pending[v] += x;
    }
    static void push(int v) {
        if (pending[v] != 0) {
            change(2 * v, pending[v]);
            change(2 * v + 1, pending[v]);
            pending[v] = 0;
        }
    }
    static void update(int v, int lo, int hi, int l, int r, long x) {
        if (l <= lo && hi <= r) {
            change(v, x);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * v, lo, mid, l, r, x);
        if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x);
        pull(v);
    }
    static long ask(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return heat[v];
        push(v);
        int mid = (lo + hi) / 2;
        long total = 0;
        if (l <= mid) total += ask(2 * v, lo, mid, l, r);
        if (r > mid) total += ask(2 * v + 1, mid + 1, hi, l, r);
        return total;
    }

    // ops[i] = (t, l, r, x): t = 1 adds x to the current of sections l..r, t = 2 asks for the heat of l..r.
    static List<Long> heatLoss(int n, long[] res, long[] cur, long[][] ops) {
        build(1, 1, n, res, cur);
        List<Long> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2], x = (int) op[3];  // viz: op
            if (t == 1) update(1, 1, n, l, r, x);
            else out.add(ask(1, 1, n, l, r));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] res = new long[n];
        for (int i = 0; i < n; i++) res[i] = in.nextLong();
        long[] cur = new long[n];
        for (int i = 0; i < n; i++) cur[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
            if (ops[i][0] == 1) ops[i][3] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : heatLoss(n, res, cur, ops)) sb.append(v).append('\n');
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
