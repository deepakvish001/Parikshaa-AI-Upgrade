import java.io.*;
import java.util.*;

public class Main {
    static long[] top, second, many, width, total, debt;
    static long[] bigFlow, bigDebt, restFlow, restDebt;

    static void pull(int x) {
        int p = 2 * x, q = 2 * x + 1;
        total[x] = total[p] + total[q];
        debt[x] = debt[p] + debt[q];
        top[x] = Math.max(top[p], top[q]);
        many[x] = (top[p] == top[x] ? many[p] : 0) + (top[q] == top[x] ? many[q] : 0);
        second[x] = Math.max(top[p] == top[x] ? second[p] : top[p], top[q] == top[x] ? second[q] : top[q]);
    }

    static void apply(int x, long big, long bigD, long rest, long restD) {
        long others = width[x] - many[x];
        total[x] += big * many[x] + rest * others;
        debt[x] += bigD * many[x] + restD * others;
        top[x] += big;
        if (others > 0) second[x] += rest;
        bigFlow[x] += big;
        bigDebt[x] += bigD;
        restFlow[x] += rest;
        restDebt[x] += restD;
    }

    static void push(int x) {
        long best = Math.max(top[2 * x], top[2 * x + 1]);
        for (int c = 2 * x; c <= 2 * x + 1; c++) {
            if (top[c] == best) apply(c, bigFlow[x], bigDebt[x], restFlow[x], restDebt[x]);
            else apply(c, restFlow[x], restDebt[x], restFlow[x], restDebt[x]);
        }
        bigFlow[x] = bigDebt[x] = restFlow[x] = restDebt[x] = 0;
    }

    static void cap(int x, int lo, int hi, int l, int r, long limit, long t) {
        if (r < lo || hi < l || top[x] <= limit) return;
        if (l <= lo && hi <= r && second[x] < limit) {
            long drop = limit - top[x];
            apply(x, drop, drop * t, 0, 0);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        cap(2 * x, lo, mid, l, r, limit, t);
        cap(2 * x + 1, mid + 1, hi, l, r, limit, t);
        pull(x);
    }

    static void grow(int x, int lo, int hi, int l, int r, long v, long t) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, v, v * t, v, v * t);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        grow(2 * x, lo, mid, l, r, v, t);
        grow(2 * x + 1, mid + 1, hi, l, r, v, t);
        pull(x);
    }

    static long ask(int x, int lo, int hi, int l, int r, long t) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return total[x] * t - debt[x];
        push(x);
        int mid = (lo + hi) / 2;
        return ask(2 * x, lo, mid, l, r, t) + ask(2 * x + 1, mid + 1, hi, l, r, t);
    }

    // Each event is {1, t, l, r, x}, {2, t, l, r, v} or {3, t, l, r}. Return the answers in order.
    static List<Long> carTotals(int n, int[] flow, int[][] events) {
        int size = 1;
        while (size < n) size *= 2;
        top = new long[2 * size];
        second = new long[2 * size];
        many = new long[2 * size];
        width = new long[2 * size];
        total = new long[2 * size];
        debt = new long[2 * size];
        bigFlow = new long[2 * size];
        bigDebt = new long[2 * size];
        restFlow = new long[2 * size];
        restDebt = new long[2 * size];
        for (int i = 0; i < size; i++) {
            int x = size + i;
            top[x] = total[x] = i < n ? flow[i] : 0;
            second[x] = -1;
            many[x] = width[x] = 1;
        }
        for (int x = size - 1; x > 0; x--) {
            width[x] = 2 * width[2 * x];
            pull(x);
        }
        List<Long> out = new ArrayList<>();
        for (int[] event : events) {
            int kind = event[0], t = event[1], l = event[2], r = event[3];  // viz: event
            if (kind == 1) cap(1, 1, size, l, r, event[4], t);
            else if (kind == 2) grow(1, 1, size, l, r, event[4], t);
            else out.add(ask(1, 1, size, l, r, t));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), g = in.nextInt(), q = in.nextInt(), n = k * g;
        int[] flow = new int[n];
        for (int i = 0; i < n; i++) flow[i] = i % g == 0 ? in.nextInt() : flow[i - 1];
        int[][] events = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            events[i] = new int[kind == 3 ? 4 : 5];
            events[i][0] = kind;
            for (int j = 1; j < events[i].length; j++) events[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long a : carTotals(n, flow, events)) sb.append(a).append('\n');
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
