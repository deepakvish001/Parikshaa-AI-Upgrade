import java.io.*;
import java.util.*;

public class Main {
    static class Part {
        int len, low, pre, suf, best;
    }
    static Part[] node = new Part[400005];
    static int[] pending = new int[400005];

    static Part join(Part a, Part b) {
        int m = a.low < b.low ? a.low : b.low;
        int ap = 0, as = 0, ab = 0, bp = 0, bs = 0, bb = 0;
        if (a.low == m) { ap = a.pre; as = a.suf; ab = a.best; }
        if (b.low == m) { bp = b.pre; bs = b.suf; bb = b.best; }
        Part c = new Part();
        c.len = a.len + b.len;
        c.low = m;
        c.pre = ap == a.len ? a.len + bp : ap;
        c.suf = bs == b.len ? b.len + as : bs;
        c.best = ab > bb ? ab : bb;
        if (as + bp > c.best) c.best = as + bp;
        return c;
    }
    static void build(int v, int lo, int hi) {
        node[v] = new Part();
        node[v].len = node[v].pre = node[v].suf = node[v].best = hi - lo + 1;
        if (lo == hi) return;
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid);
        build(2 * v + 1, mid + 1, hi);
    }
    static void addTo(int v, int d) {
        node[v].low += d;
        pending[v] += d;
    }
    static void push(int v) {
        if (pending[v] != 0) {
            addTo(2 * v, pending[v]);
            addTo(2 * v + 1, pending[v]);
            pending[v] = 0;
        }
    }
    static void update(int v, int lo, int hi, int l, int r, int d) {
        if (l <= lo && hi <= r) {
            addTo(v, d);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * v, lo, mid, l, r, d);
        if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, d);
        node[v] = join(node[2 * v], node[2 * v + 1]);
    }
    static Part ask(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return node[v];
        push(v);
        int mid = (lo + hi) / 2;
        if (r <= mid) return ask(2 * v, lo, mid, l, r);
        if (l > mid) return ask(2 * v + 1, mid + 1, hi, l, r);
        return join(ask(2 * v, lo, mid, l, r), ask(2 * v + 1, mid + 1, hi, l, r));
    }

    // ops[i] = (t, l, r, 0): t = 1 opens a permit on l..r, t = 2 closes one, t = 3 asks for the longest free run inside l..r.
    static List<Long> freeStretch(int n, long[][] ops) {
        build(1, 1, n);
        List<Long> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2];  // viz: op
            if (t == 3) {
                Part res = ask(1, 1, n, l, r);
                out.add((long) (res.low == 0 ? res.best : 0));
            } else {
                update(1, 1, n, l, r, t == 1 ? 1 : -1);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : freeStretch(n, ops)) sb.append(v).append('\n');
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
