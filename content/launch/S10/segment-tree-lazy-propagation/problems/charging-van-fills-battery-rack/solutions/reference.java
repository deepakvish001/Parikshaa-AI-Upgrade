import java.io.*;
import java.util.*;

public class Main {
    static long[] total = new long[400005], room = new long[400005];
    static long units;
    static int[] edge = new int[400005], mark = new int[400005];
    static int last;

    static void pull(int v) {
        room[v] = room[2 * v] + room[2 * v + 1];
        edge[v] = edge[2 * v + 1] != 0 ? edge[2 * v + 1] : edge[2 * v];
    }
    static void build(int v, int lo, int hi, long[] cap) {
        if (lo == hi) {
            total[v] = room[v] = cap[lo - 1];
            edge[v] = lo;
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, cap);
        build(2 * v + 1, mid + 1, hi, cap);
        total[v] = total[2 * v] + total[2 * v + 1];
        pull(v);
    }
    /* m = 1: every battery of the node is full, m = 2: every one is empty */
    static void put(int v, int hi, int m) {
        mark[v] = m;
        room[v] = m == 1 ? 0 : total[v];
        edge[v] = m == 1 ? 0 : hi;
    }
    static void push(int v, int lo, int hi) {
        if (mark[v] != 0) {
            int mid = (lo + hi) / 2;
            put(2 * v, mid, mark[v]);
            put(2 * v + 1, hi, mark[v]);
            mark[v] = 0;
        }
    }
    static void pour(int v, int lo, int hi, int p) {
        if (hi < p || units == 0 || room[v] == 0) return;
        if (p <= lo && room[v] <= units) {
            units -= room[v];
            last = edge[v];
            put(v, hi, 1);
            return;
        }
        if (lo == hi) {
            room[v] -= units;
            units = 0;
            last = lo;
            return;
        }
        push(v, lo, hi);
        int mid = (lo + hi) / 2;
        pour(2 * v, lo, mid, p);
        pour(2 * v + 1, mid + 1, hi, p);
        pull(v);
    }
    static long drain(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) {
            long got = total[v] - room[v];
            put(v, hi, 2);
            return got;
        }
        push(v, lo, hi);
        int mid = (lo + hi) / 2;
        long got = 0;
        if (l <= mid) got += drain(2 * v, lo, mid, l, r);
        if (r > mid) got += drain(2 * v + 1, mid + 1, hi, l, r);
        pull(v);
        return got;
    }

    // ops[i] = (t, a, b, 0): t = 1 sends a van to battery a with b units, t = 2 takes batteries a..b out and empties them.
    static List<long[]> chargeRack(int n, long[] cap, long[][] ops) {
        build(1, 1, n, cap);
        List<long[]> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1];
            long r = op[2];  // viz: op
            if (t == 1) {
                units = r;
                last = 0;
                pour(1, 1, n, l);
                out.add(new long[] {last, units});
            } else {
                out.add(new long[] {drain(1, 1, n, l, (int) r)});
            }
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
        }
        StringBuilder sb = new StringBuilder();
        for (long[] line : chargeRack(n, cap, ops)) {
            for (int i = 0; i < line.length; i++) sb.append(i > 0 ? " " : "").append(line[i]);
            sb.append('\n');
        }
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
