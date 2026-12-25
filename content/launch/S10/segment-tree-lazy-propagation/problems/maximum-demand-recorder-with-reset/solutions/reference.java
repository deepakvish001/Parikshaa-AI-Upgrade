import java.io.*;
import java.util.*;

public class Main {
    static final long LOWEST = -100000000000000000L;
    static long[] now = new long[400005], peak = new long[400005], ta = new long[400005], tb = new long[400005], tA = new long[400005], tB = new long[400005];
    static int[] wiped = new int[400005];

    static long larger(long x, long y) {
        return x > y ? x : y;
    }
    static void pull(int v) {
        now[v] = larger(now[2 * v], now[2 * v + 1]);
        peak[v] = larger(peak[2 * v], peak[2 * v + 1]);
    }
    static void clearTag(int v) {
        ta[v] = 0;
        tb[v] = tA[v] = tB[v] = LOWEST;
        wiped[v] = 0;
    }
    static void build(int v, int lo, int hi, long[] load) {
        clearTag(v);
        if (lo == hi) {
            now[v] = peak[v] = load[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, load);
        build(2 * v + 1, mid + 1, hi, load);
        pull(v);
    }
    static void apply(int v, long a, long b, long A, long B, int wipe) {
        long reached = larger(now[v] + A, B);
        peak[v] = wipe != 0 ? reached : larger(peak[v], reached);
        now[v] = larger(now[v] + a, b);
        long path = larger(ta[v] + A, LOWEST);
        long held = larger(tb[v] + A, B);
        if (wipe != 0) {
            tA[v] = path;
            tB[v] = larger(held, LOWEST);
            wiped[v] = 1;
        } else {
            tA[v] = larger(tA[v], path);
            tB[v] = larger(tB[v], held);
        }
        ta[v] = larger(ta[v] + a, LOWEST);
        tb[v] = larger(tb[v] + a, b);
    }
    static void push(int v) {
        apply(2 * v, ta[v], tb[v], tA[v], tB[v], wiped[v]);
        apply(2 * v + 1, ta[v], tb[v], tA[v], tB[v], wiped[v]);
        clearTag(v);
    }
    static void update(int v, int lo, int hi, int l, int r, long a, long b, int wipe) {
        if (l <= lo && hi <= r) {
            apply(v, a, b, a, b, wipe);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * v, lo, mid, l, r, a, b, wipe);
        if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, a, b, wipe);
        pull(v);
    }
    static long ask(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return peak[v];
        push(v);
        int mid = (lo + hi) / 2;
        long res = LOWEST;
        if (l <= mid) res = ask(2 * v, lo, mid, l, r);
        if (r > mid) res = larger(res, ask(2 * v + 1, mid + 1, hi, l, r));
        return res;
    }

    // ops[i] = (t, l, r, x): t = 1 adds x, t = 2 sets the load to x, t = 3 asks for the highest recorded peak, t = 4 resets the recorders.
    static List<Long> peakRecorder(int n, long[] load, long[][] ops) {
        build(1, 1, n, load);
        List<Long> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2];
            long x = op[3];  // viz: op
            if (t == 1) update(1, 1, n, l, r, x, LOWEST, 0);
            else if (t == 2) update(1, 1, n, l, r, LOWEST, x, 0);
            else if (t == 3) out.add(ask(1, 1, n, l, r));
            else update(1, 1, n, l, r, 0, LOWEST, 1);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] load = new long[n];
        for (int i = 0; i < n; i++) load[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
            if (ops[i][0] == 1 || ops[i][0] == 2) ops[i][3] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : peakRecorder(n, load, ops)) sb.append(v).append('\n');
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
