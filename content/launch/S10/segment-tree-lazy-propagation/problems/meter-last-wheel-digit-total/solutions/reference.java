import java.io.*;
import java.util.*;

public class Main {
    static int[][] cnt = new int[400005][10];
    static int[] shift_ = new int[400005];

    static void pull(int v) {
        for (int d = 0; d < 10; d++) cnt[v][d] = cnt[2 * v][d] + cnt[2 * v + 1][d];
    }
    static void build(int v, int lo, int hi, long[] dial) {
        if (lo == hi) {
            cnt[v][(int) dial[lo - 1]] = 1;
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid, dial);
        build(2 * v + 1, mid + 1, hi, dial);
        pull(v);
    }
    static void turn(int v, int k) {
        int[] moved = new int[10];
        for (int d = 0; d < 10; d++) moved[(d + k) % 10] = cnt[v][d];
        for (int d = 0; d < 10; d++) cnt[v][d] = moved[d];
        shift_[v] = (shift_[v] + k) % 10;
    }
    static void push(int v) {
        if (shift_[v] != 0) {
            turn(2 * v, shift_[v]);
            turn(2 * v + 1, shift_[v]);
            shift_[v] = 0;
        }
    }
    static void update(int v, int lo, int hi, int l, int r, int k) {
        if (l <= lo && hi <= r) {
            turn(v, k);
            return;
        }
        push(v);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * v, lo, mid, l, r, k);
        if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, k);
        pull(v);
    }
    static long ask(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) {
            long s = 0;
            for (int d = 0; d < 10; d++) s += 1L * d * cnt[v][d];
            return s;
        }
        push(v);
        int mid = (lo + hi) / 2;
        long res = 0;
        if (l <= mid) res += ask(2 * v, lo, mid, l, r);
        if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
        return res;
    }

    // ops[i] = (t, l, r, k): t = 1 adds k units to meters l..r, t = 2 asks for the digit total of l..r.
    static List<Long> dialSum(int n, long[] dial, long[][] ops) {
        build(1, 1, n, dial);
        List<Long> out = new ArrayList<>();
        for (long[] op : ops) {
            int t = (int) op[0], l = (int) op[1], r = (int) op[2], k = (int) (op[3] % 10);  // viz: op
            if (t == 1) update(1, 1, n, l, r, k);
            else out.add(ask(1, 1, n, l, r));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] dial = new long[n];
        for (int i = 0; i < n; i++) dial[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) ops[i][j] = in.nextLong();
            if (ops[i][0] == 1) ops[i][3] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : dialSum(n, dial, ops)) sb.append(v).append('\n');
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
