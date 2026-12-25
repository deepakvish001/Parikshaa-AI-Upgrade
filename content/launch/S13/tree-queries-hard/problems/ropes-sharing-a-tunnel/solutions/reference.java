import java.io.*;
import java.util.*;

public class Main {
    static int[] up, heavy, top, pos;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place in the order of chains
    static int[] starts, stops;  // Fenwick trees: where the pieces of ropes begin and end
    static int[] bend;  // of a head: the ropes that go on upwards after its tunnel
    static long[] pairKey;  // a hash table: two caves dug from one cave, and the ropes that go up from one and down to the other
    static int[] pairRopes;
    static int caves, met;

    static void add(int[] tree, int i, int s) {
        for (; i <= caves; i += i & -i) tree[i] += s;
    }

    static int sum(int[] tree, int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    static int slot(long key) {
        int i = (int)(key % 131071);
        while (pairKey[i] != 0 && pairKey[i] != key) i = i == 131070 ? 0 : i + 1;
        return i;
    }

    // One piece of a chain. s is 1 for a new rope, -1 for a rope that goes away, 0 for a lift.
    static void piece(int i, int j, int s) {
        if (s == 0) {
            met += sum(starts, j) - sum(stops, i - 1);
        } else {
            add(starts, i, s);
            add(stops, j, s);
        }
    }

    // The way from x up to l. Returns the last cave before l, or 0 when x is l.
    static int climb(int x, int l, int s) {
        int last = 0;
        while (top[x] != top[l]) {
            last = top[x];
            piece(pos[last], pos[x], s);
            x = up[last];
            if (x != l) {
                if (s == 0) met -= bend[last];
                bend[last] += s;
            }
        }
        if (x != l) {
            piece(pos[l] + 1, pos[x], s);
            last = heavy[l];
        }
        return last;
    }

    static void pass(int u, int v, int s) {
        int x = u, y = v;
        while (top[x] != top[y]) {
            if (top[x] > top[y]) {
                x = up[top[x]];
            } else {
                y = up[top[y]];
            }
        }
        int l = pos[x] < pos[y] ? x : y;
        long one = climb(u, l, s), two = climb(v, l, s);
        if (one == 0 || two == 0) return;
        long key = one < two ? one * (caves + 1) + two : two * (caves + 1) + one;
        int i = slot(key);
        if (s == 0) {
            met -= pairRopes[i];
        } else {
            pairKey[i] = key;
            pairRopes[i] += s;
        }
    }

    // p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, i} or {3, u, v}.
    // Return the answers in order.
    static int[] ropesMet(int n, int[] p, int[][] ops) {
        int q = ops.length;
        int[] answers = new int[q];
        int count = 0;
        caves = n;
        int[] under = new int[n + 1];
        up = new int[n + 1];
        heavy = new int[n + 1];
        top = new int[n + 1];
        pos = new int[n + 1];
        starts = new int[n + 1];
        stops = new int[n + 1];
        bend = new int[n + 1];
        pairKey = new long[131071];
        pairRopes = new int[131071];
        for (int v = n; v > 1; v--) {
            up[v] = p[v];
            under[v]++;
            under[p[v]] += under[v];
        }
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
        }
        int places = 0;
        for (int h = 1; h <= n; h++) {
            if (top[h] != 0) continue;
            for (int v = h; v != 0; v = heavy[v]) {
                top[v] = h;
                pos[v] = ++places;
            }
        }
        for (int t = 0; t < q; t++) {
            int kind = ops[t][0], u = ops[t][1];
            if (kind == 1) {
                pass(u, ops[t][2], 1);  // viz: rope
            } else if (kind == 2) {
                pass(ops[u - 1][1], ops[u - 1][2], -1);  // viz: off
            } else {
                met = 0;
                pass(u, ops[t][2], 0);
                answers[count++] = met;  // viz: ask
            }
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] need = {0, 3, 2, 3};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : ropesMet(n, p, ops)) text.append(x).append('\n');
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
