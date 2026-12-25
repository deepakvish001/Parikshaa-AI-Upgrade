import java.io.*;
import java.util.*;

public class Main {
    static int[] child, sibling;  // the caves dug from a cave, as a linked list
    static int[] sourceAt, askAt, older;  // the lines of a cave: its sources, its questions, and the next line of the same list
    static int[] gone, order, above, part;
    static long[] far, puffs, keys, count_, minutes;
    static int len;

    // Puts u at the end of the list of caves if it can still be reached from v.
    static void reach(int u, int v, long d) {
        if (u == 0 || u == above[v] || gone[u] == 1) return;
        above[u] = v;
        far[u] = d;
        order[len++] = u;
    }

    // Adds all caves behind those from place `at` on.
    static void spread(int at, int[] p, int[] w) {
        for (int i = at; i < len; i++) {
            int v = order[i];
            part[v] = 1;
            reach(p[v], v, far[v] + w[v]);
            for (int u = child[v]; u > 0; u = sibling[u]) reach(u, v, far[v] + w[u]);
        }
    }

    // Adds sign * (puffs from the sources in the caves at places from..len-1 to the questions there), all by way of the centre.
    static void settle(int from, int sign, int[][] ops) {
        int m = 0, asked = 0;
        for (int i = from; i < len; i++) {
            int v = order[i];
            if (askAt[v] >= 0) asked = 1;
            for (int e = sourceAt[v]; e >= 0; e = older[e]) keys[m++] = 2 * (ops[e][1] + far[v]) + ops[e][0] - 1;
        }
        if (m == 0 || asked == 0) return;
        Arrays.sort(keys, 0, m);
        for (int i = 0; i < m; i++) {
            long bit = keys[i] % 2;
            count_[i + 1] = count_[i] + 1 - 2 * bit;
            minutes[i + 1] = minutes[i] + (1 - 2 * bit) * ((keys[i] - bit) / 2);
        }
        for (int i = from; i < len; i++) {
            int v = order[i];
            for (int e = askAt[v]; e >= 0; e = older[e]) {
                long left = ops[e][1] - far[v];
                int lo = 0, hi = m;  // how many keys are at most 2 * left + 1
                while (lo < hi) {
                    int mid = (lo + hi) >> 1;
                    if (keys[mid] <= 2 * left + 1) lo = mid + 1;
                    else hi = mid;
                }
                puffs[e] += sign * (count_[lo] * left - minutes[lo]);
            }
        }
    }

    // p[i] is the cave above cave i, w[i] the minutes a puff needs between them. ops[i] is {1, t, v}, {2, t, v} or {3, t, v}.
    // Return the answers of the lines of kind 3, in order.
    static long[] puffsArrived(int n, int[] p, int[] w, int[][] ops) {
        int q = ops.length;
        long[] answers = new long[q];
        int count = 0;
        child = new int[n + 1];
        sibling = new int[n + 1];
        sourceAt = new int[n + 1];
        Arrays.fill(sourceAt, -1);
        askAt = new int[n + 1];
        Arrays.fill(askAt, -1);
        older = new int[q];
        gone = new int[n + 1];
        order = new int[n + 1];
        above = new int[n + 1];
        part = new int[n + 1];
        far = new long[n + 1];
        puffs = new long[q];
        keys = new long[q + 1];
        count_ = new long[q + 1];
        minutes = new long[q + 1];
        for (int v = 2; v <= n; v++) {
            sibling[v] = child[p[v]];
            child[p[v]] = v;
        }
        for (int e = 0; e < q; e++) {
            int v = ops[e][2];
            if (ops[e][0] == 3) {
                older[e] = askAt[v];
                askAt[v] = e;
            } else {
                older[e] = sourceAt[v];
                sourceAt[v] = e;
            }
            continue;  // viz: read
        }
        int[] starts = new int[n + 1];
        int waiting = 0;
        starts[waiting++] = 1;
        while (waiting > 0) {
            int centre = starts[--waiting];
            order[0] = centre;
            above[centre] = 0;
            len = 1;
            spread(0, p, w);
            int all = len;
            for (int i = all - 1; i >= 0; i--) {
                int v = order[i];
                if (2 * part[v] >= all) {
                    centre = v;  // the deepest cave with at least half of the caves below it
                    break;
                }
                part[above[v]] += part[v];
            }
            gone[centre] = 1;
            order[0] = centre;
            above[centre] = 0;
            far[centre] = 0;
            len = 1;
            for (int k = child[centre], up = p[centre]; k > 0 || up > 0;) {
                int side = up > 0 ? up : k, at = len;
                long d = up > 0 ? w[centre] : w[k];
                if (up > 0) up = 0;
                else k = sibling[k];
                reach(side, centre, d);
                if (len == at) continue;
                spread(at, p, w);
                starts[waiting++] = side;
                settle(at, -1, ops);
            }
            settle(0, 1, ops);
        }
        for (int e = 0; e < q; e++) {
            if (ops[e][0] != 3) continue;
            answers[count++] = puffs[e];  // viz: ask
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] w = new int[n + 1];
        for (int i = 2; i <= n; i++) w[i] = in.nextInt();
        int[] need = {0, 3, 3, 3};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : puffsArrived(n, p, w, ops)) text.append(x).append('\n');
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
