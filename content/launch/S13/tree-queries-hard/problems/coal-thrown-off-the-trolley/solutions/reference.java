import java.io.*;
import java.util.*;

public class Main {
    static int[] top, place, base, width;  // of a cave: the head of its chain, its place there; of a head: where its tree starts, its leaves

    // Cuts the mine into heavy chains and returns the cells that all their trees need.
    static int cutIntoChains(int n, int[] p) {
        int[] under = new int[n + 1];
        Arrays.fill(under, 1);
        int[] heavy = new int[n + 1];
        int[] len = new int[n + 1];
        top = new int[n + 1];
        place = new int[n + 1];
        base = new int[n + 1];
        width = new int[n + 1];
        Arrays.fill(width, 1);
        for (int v = n; v > 1; v--) under[p[v]] += under[v];
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
        }
        for (int v = 1; v <= n; v++) {
            if (v > 1 && heavy[p[v]] == v) {
                top[v] = top[p[v]];
                place[v] = place[p[v]] + 1;
            } else {
                top[v] = v;
            }
            len[top[v]]++;
        }
        int cells = 0;
        for (int v = 1; v <= n; v++) {
            if (top[v] != v) continue;
            while (width[v] < len[v]) width[v] *= 2;
            base[v] = cells;
            cells += 2 * width[v];
        }
        return cells;
    }
    static long[] total, goDown, goUp;  // of a block: coal added, the limit when it is crossed downwards, and upwards
    static int[] markA, markC;  // numbers set on the whole block and not yet passed to its halves, or -1
    static long load, given;

    static void cover(int cell, int k, int a, int c) {
        total[cell] = (long)k * a;
        goDown[cell] = c;
        goUp[cell] = c;
        markA[cell] = a;
        markC[cell] = c;
    }

    static void push(int b, int x, int half) {
        if (markA[b + x] >= 0) {
            cover(b + 2 * x, half, markA[b + x], markC[b + x]);
            cover(b + 2 * x + 1, half, markA[b + x], markC[b + x]);
            markA[b + x] = -1;
        }
    }

    static void paint(int b, int x, int lo, int hi, int i, int j, int a, int c) {
        if (i <= lo && hi <= j) {
            cover(b + x, hi - lo + 1, a, c);
            return;
        }
        int mid = (lo + hi) >> 1;
        push(b, x, mid - lo + 1);
        if (i <= mid) paint(b, 2 * x, lo, mid, i, j, a, c);
        if (j > mid) paint(b, 2 * x + 1, mid + 1, hi, i, j, a, c);
        int l = b + 2 * x, r = l + 1;
        total[b + x] = total[l] + total[r];
        goDown[b + x] = Math.min(goDown[l] + total[r], goDown[r]);
        goUp[b + x] = Math.min(goUp[r] + total[l], goUp[l]);
    }

    static void ride(int b, int x, int lo, int hi, int i, int j, int up) {
        if (i <= lo && hi <= j) {
            load = Math.min(load + total[b + x], up == 1 ? goUp[b + x] : goDown[b + x]);
            given += total[b + x];
            return;
        }
        int mid = (lo + hi) >> 1;
        push(b, x, mid - lo + 1);
        if (up == 1) {
            if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
            if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
        } else {
            if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
            if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
        }
    }

    // p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, a, c} or {2, u, v, x}.
    // Return the answers of the lines of kind 2, in order.
    static long[] coalThrown(int n, int[] p, int[][] ops) {
        int q = ops.length;
        long[] answers = new long[q];
        int count = 0;
        int cells = cutIntoChains(n, p);
        total = new long[cells];
        goDown = new long[cells];
        Arrays.fill(goDown, 1000000000000000L);
        goUp = new long[cells];
        Arrays.fill(goUp, 1000000000000000L);
        markA = new int[cells];
        Arrays.fill(markA, -1);
        markC = new int[cells];
        int[] from = new int[64];  // the pieces of the way down: chain, first place, last place
        int[] first = new int[64];
        int[] last = new int[64];
        for (int t = 0; t < q; t++) {
            int kind = ops[t][0], u = ops[t][1], v = ops[t][2], downs = 0;
            int a = ops[t][3], c = ops[t][4];
            if (kind == 2) {
                load = a;
                given = 0;
            }
            while (1 == 1) {
                int h = top[u], g = top[v];
                if (h != g && h < g) {
                    from[downs] = g;
                    first[downs] = 0;
                    last[downs++] = place[v];
                    v = p[g];
                    continue;
                }
                int i = h == g ? place[v] : 0;
                if (h == g && place[u] < place[v]) {
                    from[downs] = h;
                    first[downs] = place[u];
                    last[downs++] = place[v];
                    break;
                }
                if (kind == 1) paint(base[h], 1, 0, width[h] - 1, i, place[u], a, c);
                else ride(base[h], 1, 0, width[h] - 1, i, place[u], 1);
                if (h == g) break;
                u = p[h];
            }
            for (int d = downs - 1; d >= 0; d--) {
                int h = from[d];
                if (kind == 1) paint(base[h], 1, 0, width[h] - 1, first[d], last[d], a, c);
                else ride(base[h], 1, 0, width[h] - 1, first[d], last[d], 0);
            }
            if (kind == 1) continue;  // viz: change
            answers[count++] = a + given - load;  // viz: ask
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] need = {0, 5, 4};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : coalThrown(n, p, ops)) text.append(x).append('\n');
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
