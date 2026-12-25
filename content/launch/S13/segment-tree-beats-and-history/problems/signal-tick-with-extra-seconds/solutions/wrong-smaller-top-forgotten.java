import java.io.*;
import java.util.*;

public class Main {
    static int[] top, second, step;

    static int gcd(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static void add(int x, int c) {
        if (c < 0 || c == top[x]) return;
        if (second[x] >= 0) step[x] = gcd(step[x], Math.abs(c - second[x]));
        second[x] = Math.max(second[x], c);
    }

    static void pull(int x) {
        int p = 2 * x, q = 2 * x + 1;
        top[x] = Math.max(top[p], top[q]);
        second[x] = -1;
        step[x] = gcd(step[p], step[q]);
        int low = Math.min(top[p], top[q]);
        add(x, second[p]);
        add(x, second[q]);
        if (second[x] < low) add(x, low);
    }

    static void push(int x) {
        top[2 * x] = Math.min(top[2 * x], top[x]);
        top[2 * x + 1] = Math.min(top[2 * x + 1], top[x]);
    }

    static void cut(int x, int lo, int hi, int l, int r, int limit) {
        if (r < lo || hi < l || top[x] <= limit) return;
        if (l <= lo && hi <= r && second[x] < limit) {
            top[x] = limit;
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        cut(2 * x, lo, mid, l, r, limit);
        cut(2 * x + 1, mid + 1, hi, l, r, limit);
        pull(x);
    }

    static void replace(int x, int lo, int hi, int p, int c) {
        if (lo == hi) {
            top[x] = c;
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        if (p <= mid) replace(2 * x, lo, mid, p, c);
        else replace(2 * x + 1, mid + 1, hi, p, c);
        pull(x);
    }

    static int ask(int x, int lo, int hi, int l, int r, int d) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) {
            int tick = top[x] + d;
            if (second[x] >= 0) tick = gcd(gcd(tick, second[x] + d), step[x]);
            return tick;
        }
        push(x);
        int mid = (lo + hi) / 2;
        return gcd(ask(2 * x, lo, mid, l, r, d), ask(2 * x + 1, mid + 1, hi, l, r, d));
    }

    // Each order is {1, l, r, x}, {2, p, c} or {3, l, r, d}. Return the answers in order.
    static List<Integer> commonTicks(int n, int[] cycle, int[][] orders) {
        int size = 1;
        while (size < n) size *= 2;
        top = new int[2 * size];
        second = new int[2 * size];
        step = new int[2 * size];
        Arrays.fill(top, -1);
        Arrays.fill(second, -1);
        System.arraycopy(cycle, 0, top, size, n);
        for (int x = size - 1; x > 0; x--) pull(x);
        List<Integer> out = new ArrayList<>();
        for (int[] order : orders) {
            int kind = order[0];  // viz: order
            if (kind == 1) cut(1, 1, size, order[1], order[2], order[3]);
            else if (kind == 2) replace(1, 1, size, order[1], order[2]);
            else out.add(ask(1, 1, size, order[1], order[2], order[3]));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] cycle = new int[n];
        for (int i = 0; i < n; i++) cycle[i] = i < k ? in.nextInt() : cycle[i - k];
        int[][] orders = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            orders[i] = new int[kind == 2 ? 3 : 4];
            orders[i][0] = kind;
            for (int j = 1; j < orders[i].length; j++) orders[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int a : commonTicks(n, cycle, orders)) sb.append(a).append('\n');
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
