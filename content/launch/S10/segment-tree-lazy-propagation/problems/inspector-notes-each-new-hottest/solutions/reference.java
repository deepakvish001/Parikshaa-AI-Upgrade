import java.io.*;
import java.util.*;

public class Main {
    static long[] top, add;
    static int[] right;
    static long hottest;
    static int noted;

    static void shift(int node, long x) {
        top[node] += x;
        add[node] += x;
    }

    static void push(int node) {
        if (add[node] != 0) {
            shift(2 * node, add[node]);
            shift(2 * node + 1, add[node]);
            add[node] = 0;
        }
    }

    static int beat(int node, int lo, int hi, long bar) {
        if (top[node] <= bar) return 0;
        if (lo == hi) return 1;
        push(node);
        int mid = (lo + hi) / 2;
        if (top[2 * node] <= bar) return beat(2 * node + 1, mid + 1, hi, bar);
        return beat(2 * node, lo, mid, bar) + right[node];
    }

    static void pull(int node, int mid, int hi) {
        top[node] = Math.max(top[2 * node], top[2 * node + 1]);
        right[node] = beat(2 * node + 1, mid + 1, hi, top[2 * node]);
    }

    static void build(int node, int lo, int hi, int[] t) {
        if (lo == hi) { top[node] = t[lo]; return; }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, t);
        build(2 * node + 1, mid + 1, hi, t);
        pull(node, mid, hi);
    }

    static void update(int node, int lo, int hi, int l, int r, long x) {
        if (l <= lo && hi <= r) { shift(node, x); return; }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, x);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, x);
        pull(node, mid, hi);
    }

    static void walk(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) {
            noted += beat(node, lo, hi, hottest);
            hottest = Math.max(hottest, top[node]);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) walk(2 * node, lo, mid, l, r);
        if (r > mid) walk(2 * node + 1, mid + 1, hi, l, r);
    }

    // ops holds {kind, l, r, x}, with x equal to 0 for a walk. Return the count of every walk.
    static List<Integer> notedCounts(int n, int[] temp, int[][] ops) {
        top = new long[4 * n];
        add = new long[4 * n];
        right = new int[4 * n];
        build(1, 0, n - 1, temp);
        List<Integer> out = new ArrayList<>();
        for (int[] op : ops) {
            int kind = op[0], l = op[1] - 1, r = op[2] - 1;
            if (kind == 1) {
                update(1, 0, n - 1, l, r, op[3]);  // viz: heat
            } else {
                hottest = Long.MIN_VALUE;
                noted = 0;
                walk(1, 0, n - 1, l, r);
                out.add(noted);  // viz: walk
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] temp = new int[n];
        for (int i = 0; i < n; i++) temp[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
            op[2] = in.nextInt();
            if (op[0] == 1) op[3] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : notedCounts(n, temp, ops)) sb.append(v).append('\n');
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
