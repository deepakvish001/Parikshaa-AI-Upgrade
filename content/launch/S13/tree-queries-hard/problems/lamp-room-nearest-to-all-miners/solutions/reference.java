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
    static int[] caveAt;
    static long[] steps, shifts;  // Fenwick trees: prefix(i) = i * (sum of steps) - (sum of shifts)

    static void addFrom(int n, int i, long x) {
        long shift = x * (i - 1);
        for (; i <= n; i += i & -i) {
            steps[i] += x;
            shifts[i] += shift;
        }
    }

    static long prefix(int i) {
        long a = 0, b = 0;
        for (int k = i; k > 0; k &= k - 1) {
            a += steps[k];
            b += shifts[k];
        }
        return a * i - b;
    }

    // The miners in the part below v.
    static long part(int v) {
        return prefix(first[v] + under[v] - 1) - prefix(first[v] - 1);
    }

    // p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x}, {2, v, x} or {3}.
    // Return the answers of the lines of kind 3, in order.
    static int[] lampRoom(int n, int[] p, int[][] ops) {
        int q = ops.length;
        int[] answers = new int[q];
        int count = 0;
        numberCaves(n, p);
        caveAt = new int[n + 1];
        for (int v = 1; v <= n; v++) caveAt[first[v]] = v;
        steps = new long[n + 2];
        shifts = new long[n + 2];
        long total = 0;
        for (int t = 0; t < q; t++) {
            if (ops[t][0] == 1) {
                int u = ops[t][1], v = ops[t][2], x = ops[t][3];
                while (1 == 1) {
                    if (top[u] < top[v] || (top[u] == top[v] && first[u] < first[v])) {
                        int other = u;
                        u = v;
                        v = other;
                    }
                    int same = top[u] == top[v] ? 1 : 0;
                    int i = same == 1 ? first[v] : first[top[u]];
                    addFrom(n, i, x);
                    addFrom(n, first[u] + 1, -x);
                    total += (long)x * (first[u] - i + 1);
                    if (same == 1) break;
                    u = p[top[u]];
                }
                continue;  // viz: route
            }
            if (ops[t][0] == 2) {
                int v = ops[t][1], x = ops[t][2];
                addFrom(n, first[v], x);
                addFrom(n, first[v] + under[v], -x);
                total += (long)x * under[v];
                continue;  // viz: part
            }
            int room = 1;
            if (total > 0) {
                // the first number whose prefix holds more than half of the miners
                int at = 0;
                long a = 0, b = 0;
                for (int step = 1 << 16; step > 0; step >>= 1) {
                    int to = at + step;
                    if (to <= n && 2 * ((a + steps[to]) * to - b - shifts[to]) <= total) {
                        at = to;
                        a += steps[to];
                        b += shifts[to];
                    }
                }
                int v = caveAt[at + 1];
                while (2 * part(top[v]) <= total) v = p[top[v]];
                int lo = first[top[v]], hi = first[v];
                while (lo < hi) {
                    int mid = (lo + hi + 1) >> 1;
                    if (2 * part(caveAt[mid]) > total) lo = mid;
                    else hi = mid - 1;
                }
                room = caveAt[lo];
            }
            answers[count++] = room;  // viz: ask
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] need = {0, 4, 3, 1};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : lampRoom(n, p, ops)) text.append(x).append('\n');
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
