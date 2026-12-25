import java.io.*;
import java.util.*;

public class Main {
    static int[] under, top, first;  // of a cave: caves in its part (with itself), the head of its chain, its number in the walk order

    // Numbers the caves 1..n so that a chain and the part below a cave are both blocks.
    static void numberCaves(int n, int[] p) {
        under = new int[n + 1];
        Arrays.fill(under, 1);
        top = new int[n + 1];
        first = new int[n + 1];
        Arrays.fill(first, 1);
        int[] heavy = new int[n + 1];
        int[] free = new int[n + 1];
        under[0] = 0;
        for (int v = n; v > 1; v--) under[p[v]] += under[v];
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
        }
        for (int v = 1; v <= n; v++) {
            top[v] = v;
            if (v > 1 && heavy[p[v]] == v) {
                top[v] = top[p[v]];
                first[v] = first[p[v]] + 1;
            } else if (v > 1) {
                first[v] = free[p[v]];
                free[p[v]] += under[v];
            }
            free[v] = first[v] + 1 + under[heavy[v]];
        }
    }
    static int[] depth, one, two;  // depth of a cave; the two crews of the farthest pair of a block, 0 for an empty block
    static long[] key, reach;  // delay plus depth of a crew; the length of the farthest pair of a block
    static int[] lowest, logs;  // lowest[k * (n + 1) + i]: the least depth of a parent among 2^k caves in walk order from i on
    static int span;

    // Delay of i + distance + delay of j.
    static long gap(int i, int j) {
        if (i == j) return 2 * (key[i] - depth[i]);
        int x = first[i], y = first[j];
        if (x > y) {
            x = first[j];
            y = first[i];
        }
        int k = logs[y - x];
        int m = lowest[k * span + x + 1], other = lowest[k * span + y + 1 - (1 << k)];
        if (other < m) m = other;
        return key[i] + key[j] - 2 * m;
    }

    // Writes the farthest pair of the blocks x and y together into block z.
    static void join(int x, int y, int z) {
        int i = one[x], j = two[x], k = one[y], l = two[y];
        int left = i, right = j;
        long best = reach[x];
        if (i == 0 || (k > 0 && reach[y] > best)) {
            left = k;
            right = l;
            best = reach[y];
        }
        if (i > 0 && k > 0) {
            for (int s = 0; s < 4; s++) {
                int g = s < 2 ? i : j, h = s % 2 == 0 ? k : l;
                long d = gap(g, h);
                if (d > best) {
                    best = d;
                    left = g;
                    right = h;
                }
            }
        }
        one[z] = left;
        two[z] = right;
        reach[z] = best;
    }

    // p[i] is the cave from which cave i was dug, a[i] the starting delay of crew i. ops[i] is {1, i, y} or {2, l, r}.
    // Return the answers of the lines of kind 2, in order.
    static long[] earliestMeeting(int n, int[] p, int[] a, int[][] ops) {
        int q = ops.length;
        long[] answers = new long[q];
        int count = 0;
        numberCaves(n, p);
        span = n + 1;
        depth = new int[n + 1];
        logs = new int[n + 2];
        for (int i = 2; i <= n; i++) logs[i] = logs[i >> 1] + 1;
        int levels = logs[n] + 1;
        lowest = new int[levels * (n + 1)];
        for (int v = 2; v <= n; v++) depth[v] = depth[p[v]] + 1;
        for (int v = 2; v <= n; v++) lowest[first[v]] = depth[v] - 1;
        for (int k = 1; k < levels; k++) {
            for (int i = 1; i + (1 << k) - 1 <= n; i++) {
                int x = lowest[(k - 1) * span + i], y = lowest[(k - 1) * span + i + (1 << (k - 1))];
                lowest[k * span + i] = x < y ? x : y;
            }
        }
        int width = 1;
        while (width < n + 1) width *= 2;
        key = new long[n + 1];
        one = new int[2 * width + 1];
        two = new int[2 * width + 1];
        reach = new long[2 * width + 1];
        for (int i = 1; i <= n; i++) {
            key[i] = a[i] + depth[i];
            one[width + i] = i;
            two[width + i] = i;
            reach[width + i] = gap(i, i);
        }
        for (int x = width - 1; x > 0; x--) join(2 * x, 2 * x + 1, x);
        int far = 2 * width;  // the block that collects an alarm
        for (int t = 0; t < q; t++) {
            if (ops[t][0] == 1) {
                int i = ops[t][1];
                key[i] = ops[t][2] + depth[i];
                reach[width + i] = gap(i, i);
                for (int x = (width + i) >> 1; x > 0; x >>= 1) join(2 * x, 2 * x + 1, x);
                continue;  // viz: change
            }
            one[far] = 0;
            int l = width + ops[t][1], r = width + ops[t][2] + 1;
            while (l < r) {
                if (l % 2 == 1) join(far, l++, far);
                if (r % 2 == 1) join(far, --r, far);
                l >>= 1;
                r >>= 1;
            }
            answers[count++] = (reach[far] + reach[far] % 2) / 2;  // viz: ask
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[] need = {0, 3, 3};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : earliestMeeting(n, p, a, ops)) text.append(x).append('\n');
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
