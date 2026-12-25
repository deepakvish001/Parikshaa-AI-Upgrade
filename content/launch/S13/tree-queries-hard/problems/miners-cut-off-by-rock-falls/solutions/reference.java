import java.io.*;
import java.util.*;

public class Main {
    static int caves;
    static int[] up, heavy, top, pos, stop;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place; of a head: the last place of its chain
    static int[] share;  // Fenwick tree: a cave and what its open side lines bring to it
    static int[] cuts;  // Fenwick tree: the places where blocked and open tunnels change; the tunnel above a cave has the place of the cave
    static int[] given;  // of a head: what its line brings to the cave above it

    static void add(int[] tree, int i, int s) {
        for (; i <= caves + 1; i += i & -i) tree[i] += s;
    }

    static int sum(int[] tree, int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    // The place of cut number k. An odd cut begins blocked tunnels, an even one open tunnels.
    static int cutPlace(int k) {
        int i = 0;
        for (int step = 1 << 16; step > 0; step >>= 1) {
            if (i + step <= caves + 1 && cuts[i + step] < k) {
                i += step;
                k -= cuts[i];
            }
        }
        return i + 1;
    }

    // The miners of the open piece of the chain of h that begins at place i.
    static int piece(int i, int h) {
        int k = sum(cuts, i + 1);
        int j = k % 2 == 1 ? i : Math.min(cutPlace(k + 1) - 1, stop[h]);
        return sum(share, j) - sum(share, i - 1);
    }

    static boolean refresh(int h) {
        int now = sum(cuts, pos[h]) % 2 == 1 ? 0 : piece(pos[h], h);
        int change = now - given[h];
        if (change == 0) return false;
        given[h] = now;
        add(share, pos[up[h]], change);
        return true;
    }

    // The tunnels at the places i..j become blocked (rock = 1) or open (rock = 0).
    static void paint(int i, int j, int rock) {
        int before = sum(cuts, i - 1), after = sum(cuts, j + 1);
        for (int k = before; k < after; k++) add(cuts, cutPlace(before + 1), -1);
        if (before % 2 != rock) add(cuts, i, 1);
        if (after % 2 != rock) add(cuts, j + 1, 1);
    }

    static void route(int u, int v, int rock) {
        while (top[u] != top[v]) {
            if (top[u] < top[v]) {
                int other = u;
                u = v;
                v = other;
            }
            int h = top[u];
            paint(pos[h], pos[u], rock);
            refresh(h);
            u = up[h];
        }
        int i = Math.min(pos[u], pos[v]), j = Math.max(pos[u], pos[v]);
        if (i < j) paint(i + 1, j, rock);
        int h = top[u];
        while (h != 1 && refresh(h)) h = top[up[h]];
    }

    static int reach(int x) {
        while (true) {
            int h = top[x], k = sum(cuts, pos[x]);
            if (k % 2 == 1) return piece(pos[x], h);
            int i = cutPlace(k) - 1;  // the last blocked tunnel above x in this order
            if (i >= pos[h]) return piece(i, h);
            x = up[h];
        }
    }

    // p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, u, v} or {3, v, 0}.
    // Return the answers in order.
    static int[] minersTogether(int n, int[] p, int[][] ops) {
        caves = n;
        up = p;
        heavy = new int[n + 1];
        top = new int[n + 1];
        pos = new int[n + 1];
        stop = new int[n + 1];
        share = new int[n + 2];
        cuts = new int[n + 2];
        given = new int[n + 1];
        for (int v = n; v >= 1; v--) {
            given[v]++;
            if (v > 1) given[p[v]] += given[v];
        }
        for (int v = 2; v <= n; v++) {
            if (heavy[p[v]] == 0 || given[v] > given[heavy[p[v]]]) heavy[p[v]] = v;
        }
        int places = 0;
        for (int h = 1; h <= n; h++) {
            if (top[h] != 0) continue;
            for (int v = h; v != 0; v = heavy[v]) {
                top[v] = h;
                pos[v] = ++places;
                add(share, places, given[v] - given[heavy[v]]);
            }
            stop[h] = places;
        }
        add(cuts, 1, 1);
        add(cuts, 2, 1);
        add(cuts, n + 1, 1);
        int[] answers = new int[ops.length];
        int count = 0;
        for (int[] op : ops) {
            if (op[0] == 1) {
                route(op[1], op[2], 1);  // viz: fall
            } else if (op[0] == 2) {
                route(op[1], op[2], 0);  // viz: clear
            } else {
                answers[count++] = reach(op[1]);  // viz: meet
            }
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
            if (op[0] != 3) op[2] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : minersTogether(n, p, ops)) text.append(x).append('\n');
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
