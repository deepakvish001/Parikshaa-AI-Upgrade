import java.io.*;
import java.util.*;

public class Main {
    static long[] m1, m2, mt, d, e;
    static int[] s, u;
    static boolean[] waiting;

    static void apply(int node, int gs, long gd, int gu, long ge) {
        long old1 = m1[node], old2 = m2[node];
        long total = gs != gu ? mt[node] : 2 * (gs == 0 ? old1 : old2);
        m1[node] = (gs == 0 ? old1 : old2) + gd;
        m2[node] = (gu == 0 ? old1 : old2) + ge;
        mt[node] = total + gd + ge;
        int s0 = 0, u0 = 1;
        long d0 = 0, e0 = 0;
        if (waiting[node]) {
            s0 = s[node];
            u0 = u[node];
            d0 = d[node];
            e0 = e[node];
        }
        s[node] = gs == 0 ? s0 : u0;
        d[node] = (gs == 0 ? d0 : e0) + gd;
        u[node] = gu == 0 ? s0 : u0;
        e[node] = (gu == 0 ? d0 : e0) + ge;
        waiting[node] = true;
    }

    static void push(int node) {
        if (!waiting[node]) return;
        apply(2 * node, s[node], d[node], u[node], e[node]);
        apply(2 * node + 1, s[node], d[node], u[node], e[node]);
        waiting[node] = false;
    }

    static void pull(int node) {
        m1[node] = Math.max(m1[2 * node], m1[2 * node + 1]);
        m2[node] = Math.max(m2[2 * node], m2[2 * node + 1]);
        mt[node] = Math.max(mt[2 * node], mt[2 * node + 1]);
    }

    static void build(int node, int lo, int hi, int[] a, int[] b) {
        if (lo == hi) {
            m1[node] = a[lo];
            m2[node] = b[lo];
            mt[node] = (long) a[lo] + b[lo];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, a, b);
        build(2 * node + 1, mid + 1, hi, a, b);
        pull(node);
    }

    static void update(int node, int lo, int hi, int l, int r, int gs, long gd, int gu, long ge) {
        if (l <= lo && hi <= r) { apply(node, gs, gd, gu, ge); return; }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, gs, gd, gu, ge);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, gs, gd, gu, ge);
        pull(node);
    }

    static void query(int node, int lo, int hi, int l, int r, long[] best) {
        if (l <= lo && hi <= r) {
            best[0] = Math.max(best[0], m1[node]);
            best[1] = Math.max(best[1], m2[node]);
            best[2] = Math.max(best[2], mt[node]);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) query(2 * node, lo, mid, l, r, best);
        if (r > mid) query(2 * node + 1, mid + 1, hi, l, r, best);
    }

    // ops holds {kind, c, l, r, x}, with c or x equal to 0 where unused. Return the triples of type 4.
    static List<long[]> worstLoading(int n, int[] a, int[] b, int[][] ops) {
        m1 = new long[4 * n];
        m2 = new long[4 * n];
        mt = new long[4 * n];
        d = new long[4 * n];
        e = new long[4 * n];
        s = new int[4 * n];
        u = new int[4 * n];
        waiting = new boolean[4 * n];
        build(1, 0, n - 1, a, b);
        List<long[]> out = new ArrayList<>();
        for (int[] op : ops) {
            int kind = op[0], c = op[1], l = op[2] - 1, r = op[3] - 1, x = op[4];
            if (kind == 4) {
                long[] best = {Long.MIN_VALUE, Long.MIN_VALUE, Long.MIN_VALUE};
                query(1, 0, n - 1, l, r, best);
                out.add(best);
                continue;
            }
            int gs = 0, gu = 1;
            long gd = 0, ge = 0;
            if (kind == 1 && c == 1) gd = x;
            else if (kind == 1) ge = x;
            else if (kind == 2) { gs = 1; gu = 0; }
            else if (c == 1) gs = 1;
            else gu = 0;
            update(1, 0, n - 1, l, r, gs, gd, gu, ge);  // viz: act
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            if (op[0] == 1 || op[0] == 3) op[1] = in.nextInt();
            op[2] = in.nextInt();
            op[3] = in.nextInt();
            if (op[0] == 1) op[4] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long[] row : worstLoading(n, a, b, ops)) sb.append(row[0]).append(' ').append(row[1]).append(' ').append(row[2]).append('\n');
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
