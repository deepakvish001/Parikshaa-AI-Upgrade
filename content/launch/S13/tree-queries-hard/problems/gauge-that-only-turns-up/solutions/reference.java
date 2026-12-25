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
    static int[] high;  // the maximum of a block
    static int[] down, up;  // turns in the lower half after the upper half was passed, and in the upper half after the lower one
    static int needle, turns;

    // Turns on the way down through block x when the needle starts at h.
    static int countDown(int b, int x, int size, int h) {
        int found = 0;
        while (x < size) {
            if (high[b + 2 * x] > h) {
                found += down[b + x];
                x = 2 * x;
            } else {
                x = 2 * x + 1;
            }
        }
        return high[b + x] > h ? found + 1 : found;
    }

    // The same on the way up.
    static int countUp(int b, int x, int size, int h) {
        int found = 0;
        while (x < size) {
            if (high[b + 2 * x + 1] > h) {
                found += up[b + x];
                x = 2 * x + 1;
            } else {
                x = 2 * x;
            }
        }
        return high[b + x] > h ? found + 1 : found;
    }

    static void refresh(int b, int x, int size) {
        int near = high[b + 2 * x], far = high[b + 2 * x + 1];
        high[b + x] = near > far ? near : far;
        down[b + x] = countDown(b, 2 * x + 1, size, near);
        up[b + x] = countUp(b, 2 * x, size, far);
    }

    // Passes the places i..j that lie in block x (places lo..hi).
    static void walk(int b, int x, int size, int lo, int hi, int i, int j, int upwards) {
        if (j < lo || hi < i || high[b + x] <= needle) return;
        if (i <= lo && hi <= j) {
            turns += upwards == 1 ? countUp(b, x, size, needle) : countDown(b, x, size, needle);
            needle = high[b + x];
            return;
        }
        int mid = (lo + hi) >> 1;
        if (upwards == 1) {
            walk(b, 2 * x + 1, size, mid + 1, hi, i, j, upwards);
            walk(b, 2 * x, size, lo, mid, i, j, upwards);
        } else {
            walk(b, 2 * x, size, lo, mid, i, j, upwards);
            walk(b, 2 * x + 1, size, mid + 1, hi, i, j, upwards);
        }
    }

    // p[i] is the cave from which cave i was dug, a[i] the gas level of cave i. ops[i] is {1, v, y} or {2, u, v, h}.
    // Return the answers of the lines of kind 2, in order.
    static int[] gaugeTurns(int n, int[] p, int[] a, int[][] ops) {
        int q = ops.length;
        int[] answers = new int[q];
        int count = 0;
        int cells = cutIntoChains(n, p);
        high = new int[cells];
        Arrays.fill(high, -1);
        down = new int[cells];
        up = new int[cells];
        for (int v = 1; v <= n; v++) high[base[top[v]] + width[top[v]] + place[v]] = a[v];
        for (int v = 1; v <= n; v++) {
            if (top[v] != v) continue;
            for (int x = width[v] - 1; x > 0; x--) refresh(base[v], x, width[v]);
        }
        int[] from = new int[64];  // the pieces of the way down: chain, first place, last place
        int[] first = new int[64];
        int[] last = new int[64];
        for (int t = 0; t < q; t++) {
            int u = ops[t][1], v = ops[t][2];
            if (ops[t][0] == 1) {
                int b = base[top[u]], size = width[top[u]];
                int x = size + place[u];
                high[b + x] = v;
                for (x >>= 1; x > 0; x >>= 1) refresh(b, x, size);
                continue;  // viz: change
            }
            needle = ops[t][3];
            turns = 0;
            int pieces = 0;
            while (top[u] != top[v]) {
                int h = top[u], g = top[v];
                if (h > g) {
                    walk(base[h], 1, width[h], 0, width[h] - 1, 0, place[u], 1);
                    u = p[h];
                } else {
                    from[pieces] = g;
                    first[pieces] = 0;
                    last[pieces++] = place[v];
                    v = p[g];
                }
            }
            int h = top[u];
            if (place[u] >= place[v]) {
                walk(base[h], 1, width[h], 0, width[h] - 1, place[v], place[u], 1);
            } else {
                from[pieces] = h;
                first[pieces] = place[u];
                last[pieces++] = place[v];
            }
            for (int d = pieces - 1; d >= 0; d--) {
                int g = from[d];
                walk(base[g], 1, width[g], 0, width[g] - 1, first[d], last[d], 0);
            }
            answers[count++] = turns;  // viz: ask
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
        int[] need = {0, 3, 4};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : gaugeTurns(n, p, a, ops)) text.append(x).append('\n');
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
