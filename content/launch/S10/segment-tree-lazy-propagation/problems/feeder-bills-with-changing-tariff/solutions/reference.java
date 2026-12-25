import java.io.*;
import java.util.*;

public class Main {
    static long[] base, load;
    static long[][] tag;

    static void apply(int node, int size, long k, long a, long b, long m, long s) {
        base[node] = k * base[node] + a * load[node] + b * size;
        load[node] = m * load[node] + s * size;
        long[] t = tag[node];
        long k0 = t[0], a0 = t[1], b0 = t[2], m0 = t[3], s0 = t[4];
        t[0] = k * k0;
        t[1] = k * a0 + a * m0;
        t[2] = k * b0 + a * s0 + b;
        t[3] = m * m0;
        t[4] = m * s0 + s;
    }

    static void push(int node, int lo, int mid, int hi) {
        long[] t = tag[node];
        apply(2 * node, mid - lo + 1, t[0], t[1], t[2], t[3], t[4]);
        apply(2 * node + 1, hi - mid, t[0], t[1], t[2], t[3], t[4]);
        t[0] = 1;
        t[1] = 0;
        t[2] = 0;
        t[3] = 1;
        t[4] = 0;
    }

    static void pull(int node) {
        base[node] = base[2 * node] + base[2 * node + 1];
        load[node] = load[2 * node] + load[2 * node + 1];
    }

    static void build(int node, int lo, int hi, int[] p) {
        tag[node] = new long[] {1, 0, 0, 1, 0};
        if (lo == hi) { load[node] = p[lo]; return; }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, p);
        build(2 * node + 1, mid + 1, hi, p);
        pull(node);
    }

    static void update(int node, int lo, int hi, int l, int r, long k, long a, long b, long m, long s) {
        if (l <= lo && hi <= r) { apply(node, hi - lo + 1, k, a, b, m, s); return; }
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        if (l <= mid) update(2 * node, lo, mid, l, r, k, a, b, m, s);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, k, a, b, m, s);
        pull(node);
    }

    static long query(int node, int lo, int hi, int l, int r, long paid) {
        if (l <= lo && hi <= r) return base[node] + load[node] * paid;
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        long res = 0;
        if (l <= mid) res = query(2 * node, lo, mid, l, r, paid);
        if (r > mid) res += query(2 * node + 1, mid + 1, hi, l, r, paid);
        return res;
    }

    // ops holds {kind, x, y, z}: the numbers of the event after its kind, then zeros. Return the amounts of type 4.
    static List<Long> dueBills(int n, int[] power, int[][] ops) {
        base = new long[4 * n];
        load = new long[4 * n];
        tag = new long[4 * n][];
        build(1, 0, n - 1, power);
        long tariff = 1, paid = 0;
        List<Long> out = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                long v = op[3];
                update(1, 0, n - 1, op[1] - 1, op[2] - 1, 1, paid, -v * paid, 0, v);
            } else if (op[0] == 2) {
                tariff = op[1];
            } else if (op[0] == 3) {
                paid += tariff * op[1];  // viz: hours
            } else {
                out.add(query(1, 0, n - 1, op[1] - 1, op[2] - 1, paid));  // viz: collect
                update(1, 0, n - 1, op[1] - 1, op[2] - 1, 0, -paid, 0, 1, 0);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] power = new int[n];
        for (int i = 0; i < n; i++) power[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            int size = op[0] == 1 ? 3 : op[0] == 4 ? 2 : 1;
            for (int i = 1; i <= size; i++) op[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : dueBills(n, power, ops)) sb.append(v).append('\n');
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
