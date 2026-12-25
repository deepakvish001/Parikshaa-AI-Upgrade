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
    static long[] turnsAt, tops;  // Fenwick trees: route differences, and additions to whole parts

    static void add(long[] tree, int n, int i, long x) {
        for (; i <= n; i += i & -i) tree[i] += x;
    }

    static long prefix(long[] tree, int i) {
        long s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    static void wholePart(int n, int w, long x) {
        add(tops, n, first[w], x);
        add(tops, n, first[w] + under[w], -x);
    }

    // The dust in all caves from cave 1 down to w.
    static long fromMouth(int w) {
        if (w == 0) return 0;
        long drilled = prefix(turnsAt, first[w] + under[w] - 1) - prefix(turnsAt, first[w] - 1);
        return prefix(tops, first[w]) - drilled;
    }

    // p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x} or {2, u, v}.
    // Return the answers of the lines of kind 2, in order.
    static long[] dustOnRoute(int n, int[] p, int[][] ops) {
        int q = ops.length;
        long[] answers = new long[q];
        int count = 0;
        numberCaves(n, p);
        turnsAt = new long[n + 2];
        tops = new long[n + 2];
        for (int t = 0; t < q; t++) {
            int a = ops[t][1], b = ops[t][2], u = a, v = b;
            while (top[u] != top[v]) {
                if (top[u] > top[v]) u = p[top[u]];
                else v = p[top[v]];
            }
            int high = u < v ? u : v;  // the highest cave of the route
            int above = p[high];
            if (ops[t][0] == 1) {
                long x = ops[t][3];
                add(turnsAt, n, first[a], x);
                add(turnsAt, n, first[b], x);
                add(turnsAt, n, first[high], -x);
                wholePart(n, high, x);
                if (above > 0) add(turnsAt, n, first[above], -x);
                if (above > 0) wholePart(n, above, x);
                continue;  // viz: change
            }
            answers[count++] = fromMouth(a) + fromMouth(b) - fromMouth(high) - fromMouth(above);  // viz: ask
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] need = {0, 4, 3};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : dustOnRoute(n, p, ops)) text.append(x).append('\n');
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
