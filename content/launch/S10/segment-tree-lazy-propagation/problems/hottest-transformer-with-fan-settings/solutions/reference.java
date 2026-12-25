import java.io.*;
import java.util.*;

public class Main {
    static final long LOW = -(1L << 60);
    static long[][] best, add;
    static int[][] to;
    static boolean[] waiting;

    static void pull(int node) {
        for (int k = 0; k < 3; k++) best[node][k] = Math.max(best[2 * node][k], best[2 * node + 1][k]);
    }

    static void build(int node, int lo, int hi, int[] temp, int[] fan) {
        for (int k = 0; k < 3; k++) to[node][k] = k;
        if (lo == hi) {
            Arrays.fill(best[node], LOW);
            best[node][fan[lo - 1]] = temp[lo - 1];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, temp, fan);
        build(2 * node + 1, mid + 1, hi, temp, fan);
        pull(node);
    }

    static void apply(int node, int[] moveTo, long[] moveAdd) {
        long a = best[node][0], b = best[node][1], c = best[node][2];
        Arrays.fill(best[node], LOW);
        best[node][moveTo[0]] = Math.max(best[node][moveTo[0]], a + moveAdd[0]);
        best[node][moveTo[1]] = Math.max(best[node][moveTo[1]], b + moveAdd[1]);
        best[node][moveTo[2]] = Math.max(best[node][moveTo[2]], c + moveAdd[2]);
        for (int k = 0; k < 3; k++) {
            add[node][k] += moveAdd[to[node][k]];
            to[node][k] = moveTo[to[node][k]];
        }
        waiting[node] = true;
    }

    static void push(int node) {
        if (waiting[node]) {
            apply(2 * node, to[node], add[node]);
            apply(2 * node + 1, to[node], add[node]);
            for (int k = 0; k < 3; k++) {
                to[node][k] = k;
                add[node][k] = 0;
            }
            waiting[node] = false;
        }
    }

    static void update(int node, int lo, int hi, int l, int r, int[] moveTo, long[] moveAdd) {
        if (l <= lo && hi <= r) {
            apply(node, moveTo, moveAdd);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, moveTo, moveAdd);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, moveTo, moveAdd);
        pull(node);
    }

    static long ask(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return Math.max(best[node][0], Math.max(best[node][1], best[node][2]));
        push(node);
        int mid = (lo + hi) / 2;
        long got = LOW;
        if (l <= mid) got = ask(2 * node, lo, mid, l, r);
        if (r > mid) got = Math.max(got, ask(2 * node + 1, mid + 1, hi, l, r));
        return got;
    }

    // ops[i] is {type, l, r, x}. Return the answers of the type 3 operations.
    static List<Long> hottest(int n, int[] rate, int[] temp, int[] fan, int[][] ops) {
        best = new long[4 * n][3];
        add = new long[4 * n][3];
        to = new int[4 * n][3];
        waiting = new boolean[4 * n];
        build(1, 1, n, temp, fan);
        List<Long> answers = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 3) {
                answers.add(ask(1, 1, n, op[1], op[2]));  // viz: ask
                continue;
            }
            int[] moveTo = {0, 1, 2};
            long[] moveAdd = new long[3];
            for (int k = 0; k < 3; k++) {
                if (op[0] == 1) moveAdd[k] = (long) rate[k] * op[3];
                else moveTo[k] = op[3];
            }
            update(1, 1, n, op[1], op[2], moveTo, moveAdd);  // viz: cover
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] rate = new int[3], temp = new int[n], fan = new int[n];
        for (int i = 0; i < 3; i++) rate[i] = in.nextInt();
        for (int i = 0; i < n; i++) temp[i] = in.nextInt();
        for (int i = 0; i < n; i++) fan[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
            op[2] = in.nextInt();
            if (op[0] != 3) op[3] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : hottest(n, rate, temp, fan, ops)) text.append(x).append('\n');
        System.out.print(text);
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
