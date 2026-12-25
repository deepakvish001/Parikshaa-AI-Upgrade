import java.io.*;
import java.util.*;

public class Main {
    static final long HUGE_V = 1000000000000000L;
    static long[] low = new long[400005], high = new long[400005], shiftBy = new long[400005], bottom = new long[400005], top = new long[400005];
    static long clip(long y, long b, long c) {
        return y < b ? b : (y > c ? c : y);
    }
    static void pull(int v) {
        low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
        high[v] = high[2 * v] > high[2 * v + 1] ? high[2 * v] : high[2 * v + 1];
    }
    static void apply(int v, long a, long b, long c) {
        low[v] = clip(low[v] + a, b, c);
        high[v] = clip(high[v] + a, b, c);
        shiftBy[v] += a;
        bottom[v] = clip(bottom[v] + a, b, c);
        top[v] = clip(top[v] + a, b, c);
    }
    static void build(int v, int lo, int hi, long[] charge) {
        shiftBy[v] = 0;
        bottom[v] = -HUGE_V;
        top[v] = HUGE_V;
        if (lo == hi) {
            low[v] = high[v] = charge[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, charge);
        build(2 * v + 1, mid + 1, hi, charge);
        pull(v);
    }
    static void push(int v) {
        apply(2 * v, shiftBy[v], bottom[v], top[v]);
        apply(2 * v + 1, shiftBy[v], bottom[v], top[v]);
        shiftBy[v] = 0;
        bottom[v] = -HUGE_V;
        top[v] = HUGE_V;
    }
    static void update(int v, int lo, int hi, int l, int r, long x, long C) {
        if (l <= lo && hi <= r) {
            apply(v, x, 0, C);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * v, lo, mid, l, r, x, C);
        if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x, C);
        pull(v);
    }
    static void ask(int v, int lo, int hi, int l, int r, long[] both) {
        if (l <= lo && hi <= r) {
            if (low[v] < both[0]) both[0] = low[v];
            if (high[v] > both[1]) both[1] = high[v];
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) ask(2 * v, lo, mid, l, r, both);
        if (r > mid) ask(2 * v + 1, mid + 1, hi, l, r, both);
    }

    // ops[i] = (t, l, r, x): t = 1 pushes x units into (or draws from) batteries l..r, t = 2 asks for the lowest and highest charge.
    static List<long[]> bankLevels(int n, long C, long[] charge, long[][] ops) {
        build(1, 1, n, charge);
        List<long[]> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2], x = (int) op[3];  // viz: op
            if (t == 1) {
                update(1, 1, n, l, r, x, C);
            } else {
                long[] both = {HUGE_V, -HUGE_V};
                ask(1, 1, n, l, r, both);
                out.add(both);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long C = in.nextLong();
        long[] charge = new long[n];
        for (int i = 0; i < n; i++) charge[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
            if (ops[i][0] == 1) ops[i][3] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long[] line : bankLevels(n, C, charge, ops)) {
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
