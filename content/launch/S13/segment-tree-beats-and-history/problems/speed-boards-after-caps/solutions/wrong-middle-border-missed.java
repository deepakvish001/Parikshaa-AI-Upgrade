import java.io.*;
import java.util.*;

public class Main {
    static long[] top, second, first, last, big, rest;
    static int[] changes;
    static long before;

    static void pull(int x) {
        int p = 2 * x, q = 2 * x + 1;
        first[x] = first[p];
        last[x] = last[q];
        changes[x] = changes[p] + changes[q] + (last[p] != first[q] ? 1 : 0);
        top[x] = Math.max(top[p], top[q]);
        second[x] = Math.max(top[p] == top[x] ? second[p] : top[p], top[q] == top[x] ? second[q] : top[q]);
    }

    static void apply(int x, long up, long other) {
        first[x] += first[x] == top[x] ? up : other;
        last[x] += last[x] == top[x] ? up : other;
        top[x] += up;
        if (second[x] >= 0) second[x] += other;
        big[x] += up;
        rest[x] += other;
    }

    static void push(int x) {
        long best = Math.max(top[2 * x], top[2 * x + 1]);
        for (int c = 2 * x; c <= 2 * x + 1; c++) apply(c, top[c] == best ? big[x] : rest[x], rest[x]);
        big[x] = rest[x] = 0;
    }

    static void cap(int x, int lo, int hi, int l, int r, long value) {
        if (r < lo || hi < l || top[x] <= value) return;
        if (l <= lo && hi <= r && second[x] < value) {
            apply(x, value - top[x], 0);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        cap(2 * x, lo, mid, l, r, value);
        cap(2 * x + 1, mid + 1, hi, l, r, value);
        pull(x);
    }

    static void lift(int x, int lo, int hi, int l, int r, long value) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, value, value);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        lift(2 * x, lo, mid, l, r, value);
        lift(2 * x + 1, mid + 1, hi, l, r, value);
        pull(x);
    }

    // Walks the range from left to right; before is the limit just before the block, or -1.
    static int ask(int x, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) {
            int boards = changes[x] + (first[x] != before ? 1 : 0);
            if (before < 0) before = last[x];
            return boards;
        }
        push(x);
        int mid = (lo + hi) / 2;
        int left = ask(2 * x, lo, mid, l, r);
        return left + ask(2 * x + 1, mid + 1, hi, l, r);
    }

    // Each step is {1, l, r, x}, {2, l, r, v} or {3, l, r}. Return the answers in order.
    static List<Integer> speedBoards(int n, long[] limit, long[][] steps) {
        int size = 1;
        while (size < n) size *= 2;
        top = new long[2 * size];
        System.arraycopy(limit, 0, top, size, n);
        first = top.clone();
        last = top.clone();
        second = new long[2 * size];
        Arrays.fill(second, -1);
        big = new long[2 * size];
        rest = new long[2 * size];
        changes = new int[2 * size];
        for (int x = size - 1; x > 0; x--) pull(x);
        List<Integer> out = new ArrayList<>();
        for (long[] step : steps) {
            int kind = (int) step[0], l = (int) step[1], r = (int) step[2];  // viz: step
            if (kind == 1) {
                cap(1, 1, size, l, r, step[3]);
            } else if (kind == 2) {
                lift(1, 1, size, l, r, step[3]);
            } else {
                before = -1;
                out.add(ask(1, 1, size, l, r));
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), g = in.nextInt(), q = in.nextInt(), n = k * g;
        long[] limit = new long[n];
        for (int i = 0; i < n; i++) limit[i] = i % g == 0 ? in.nextLong() : limit[i - 1];
        long[][] steps = new long[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            steps[i] = new long[kind == 3 ? 3 : 4];
            steps[i][0] = kind;
            for (int j = 1; j < steps[i].length; j++) steps[i][j] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (int a : speedBoards(n, limit, steps)) sb.append(a).append('\n');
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
