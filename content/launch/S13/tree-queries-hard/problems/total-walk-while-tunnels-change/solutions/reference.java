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
    static long[] men, metres, ways;  // of a block of a chain: miners that join there, its length, their metres inside it
    static long everyone;  // the sum of the ways of all miners from cave 1

    // Leaf v has changed: compute its ways and all blocks above it again.
    static void refresh(int v) {
        int b = base[top[v]], x = width[top[v]] + place[v];
        long old = ways[b + 1];
        ways[b + x] = men[b + x] * metres[b + x];
        for (x >>= 1; x > 0; x >>= 1) {
            int l = b + 2 * x;
            men[b + x] = men[l] + men[l + 1];
            metres[b + x] = metres[l] + metres[l + 1];
            ways[b + x] = ways[l] + ways[l + 1] + metres[l] * men[l + 1];
        }
        everyone += ways[b + 1] - old;
    }

    // p[i] is the cave above cave i, w[i] the starting length of the tunnel between them. ops[i] is {1, v, x}, {2, v, y} or {3, v}.
    // Return the answers of the lines of kind 3, in order.
    static long[] totalWalk(int n, int[] p, int[] w, int[][] ops) {
        int q = ops.length;
        long[] answers = new long[q];
        int count = 0;
        int cells = cutIntoChains(n, p);
        men = new long[cells];
        metres = new long[cells];
        ways = new long[cells];
        for (int v = 2; v <= n; v++) metres[base[top[v]] + width[top[v]] + place[v]] = w[v];
        for (int v = 1; v <= n; v++) {
            if (top[v] != v) continue;
            for (int x = width[v] - 1; x > 0; x--) metres[base[v] + x] = metres[base[v] + 2 * x] + metres[base[v] + 2 * x + 1];
        }
        long crowd = 0;
        everyone = 0;
        for (int t = 0; t < q; t++) {
            int v = ops[t][1];
            if (ops[t][0] == 1) {
                crowd += ops[t][2];
                for (; v > 0; v = p[top[v]]) {
                    men[base[top[v]] + width[top[v]] + place[v]] += ops[t][2];
                    refresh(v);
                }
                continue;  // viz: men
            }
            if (ops[t][0] == 2) {
                metres[base[top[v]] + width[top[v]] + place[v]] = ops[t][2];
                refresh(v);
                continue;  // viz: tunnel
            }
            long way = 0, shared = 0;
            for (; v > 0; v = p[top[v]]) {
                int b = base[top[v]], x = width[top[v]] + place[v];
                long here = men[b + x], length = metres[b + x], inside = ways[b + x], below = 0;
                for (; x > 1; x >>= 1) {
                    if (x % 2 == 0) {
                        below += men[b + x + 1];
                        continue;
                    }
                    int l = b + x - 1;
                    inside += ways[l] + metres[l] * here;
                    here += men[l];
                    length += metres[l];
                }
                shared += inside + length * below;
                way += length;
            }
            answers[count++] = crowd * way + everyone - 2 * shared;  // viz: ask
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
        int[] need = {0, 3, 3, 2};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : totalWalk(n, p, w, ops)) text.append(x).append('\n');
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
