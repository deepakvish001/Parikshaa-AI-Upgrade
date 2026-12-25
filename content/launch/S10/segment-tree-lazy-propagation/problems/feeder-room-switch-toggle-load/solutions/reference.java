import java.io.*;
import java.util.*;

public class Main {
    static long[] total = new long[400005], live_ = new long[400005];
    static boolean[] flip_ = new boolean[400005];

    static void build(int v, int lo, int hi, long[] load, long[] on) {
        if (lo == hi) {
            total[v] = load[lo - 1];
            live_[v] = load[lo - 1] * on[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, load, on);
        build(2 * v + 1, mid + 1, hi, load, on);
        total[v] = total[2 * v] + total[2 * v + 1];
        live_[v] = live_[2 * v] + live_[2 * v + 1];
    }
    static void press(int v) {
        live_[v] = total[v] - live_[v];
        flip_[v] = !flip_[v];
    }
    static void push(int v) {
        if (flip_[v]) {
            press(2 * v);
            press(2 * v + 1);
            flip_[v] = false;
        }
    }
    static void toggle(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) {
            press(v);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) toggle(2 * v, lo, mid, l, r);
        if (r > mid) toggle(2 * v + 1, mid + 1, hi, l, r);
        live_[v] = live_[2 * v] + live_[2 * v + 1];
    }
    static long ask(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return live_[v];
        push(v);
        int mid = (lo + hi) / 2;
        long res = 0;
        if (l <= mid) res += ask(2 * v, lo, mid, l, r);
        if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
        return res;
    }

    // ops[i] = (t, l, r, 0): t = 1 toggles switches l..r, t = 2 asks for the ON load of l..r.
    static List<Long> feederLoad(int n, long[] load, long[] on, long[][] ops) {
        build(1, 1, n, load, on);
        List<Long> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2];  // viz: op
            if (t == 1) toggle(1, 1, n, l, r);
            else out.add(ask(1, 1, n, l, r));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] load = new long[n];
        for (int i = 0; i < n; i++) load[i] = in.nextLong();
        long[] on = new long[n];
        for (int i = 0; i < n; i++) on[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : feederLoad(n, load, on, ops)) sb.append(v).append('\n');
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
