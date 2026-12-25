import java.io.*;
import java.util.*;

public class Main {
    static int[] centre, away;  // at level * (caves + 1) + cave: the centre of the piece in which the cave lies, and how far it is
    static int[] depth, span;  // of a cave: its last level; of a centre: the farthest cave of its piece
    static int[] base, width;  // of a centre: where its tree starts, its leaves
    static int[] wet, crew, best;  // of a block: the distance of its nearest flooded cave, the cost of its quickest crew, its best pair
    static int[] many, heap;  // of a leaf: its flooded caves, the root of the heap of its crews
    static int[] cost, line, one, two, tall;  // of a node of a heap: its cost, the line in which the crew came, its children
    static int[] gone;  // of a line: 1 when its crew went home
    static int[] crown;  // the best pair over all centres
    static int caves, none, roundUp, nodes;

    // Joins two heaps with the smallest cost on top.
    static int join(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (cost[a] > cost[b]) return join(b, a);
        two[a] = join(two[a], b);
        if (tall[one[a]] < tall[two[a]]) {
            int x = one[a];
            one[a] = two[a];
            two[a] = x;
        }
        tall[a] = tall[two[a]] + 1;
        return a;
    }

    static int smaller(int a, int b) {
        return a < b ? a : b;
    }

    // Something changed at the distance y from the centre c.
    static void refresh(int c, int y) {
        int b = base[c], x = width[c] + y;
        int cell = b + x;
        while (heap[cell] != 0 && gone[line[heap[cell]]] == 1) heap[cell] = join(one[heap[cell]], two[heap[cell]]);
        wet[cell] = many[cell] > 0 ? y : none;
        crew[cell] = heap[cell] != 0 ? cost[heap[cell]] : none;
        best[cell] = wet[cell] + crew[cell];
        for (x >>= 1; x > 0; x >>= 1) {
            cell = b + x;
            int near = b + 2 * x, far = b + 2 * x + 1;
            int w = smaller(wet[near], wet[far]), g = smaller(crew[near], crew[far]);
            int k = smaller(wet[near] + crew[far], smaller(best[near], best[far]));
            if (wet[cell] == w && crew[cell] == g && best[cell] == k) return;
            wet[cell] = w;
            crew[cell] = g;
            best[cell] = k;
        }
        x = roundUp + c;
        crown[x] = best[b + 1];
        for (x >>= 1; x > 0; x >>= 1) crown[x] = smaller(crown[2 * x], crown[2 * x + 1]);
    }

    // Splits the mine at centres, all pieces of one level at once.
    static void split(int n, int[] up) {
        int[] cut = new int[n + 1];
        int[] live = new int[n + 1];
        int[] under = new int[n + 1];
        int[] head = new int[n + 1];
        int[] mid = new int[n + 1];
        int left = n;
        for (int i = 0; i < n; i++) live[i] = i + 1;
        cut[0] = 1;
        for (int level = 0; left > 0; level++) {
            int at = level * (n + 1);
            for (int i = 0; i < left; i++) under[live[i]] = 1;
            for (int i = left - 1; i >= 0; i--) {
                int v = live[i];
                if (cut[up[v]] == 0) under[up[v]] += under[v];
            }
            for (int i = 0; i < left; i++) {
                int v = live[i];
                head[v] = cut[up[v]] == 1 ? v : head[up[v]];
                if (2 * under[v] >= under[head[v]]) mid[head[v]] = v;  // the last one is the centre
                away[at + v] = -1;
            }
            for (int i = 0; i < left; i++) {
                int v = live[i];
                if (head[v] != v) continue;
                int d = 0;
                for (int x = mid[v]; x != v; x = up[x]) away[at + x] = d++;
                away[at + v] = d;
            }
            int rest = 0;
            for (int i = 0; i < left; i++) {
                int v = live[i];
                int c = mid[head[v]];
                centre[at + v] = c;
                if (away[at + v] < 0) away[at + v] = away[at + up[v]] + 1;
                if (away[at + v] > span[c]) span[c] = away[at + v];
                depth[v] = level;
            }
            for (int i = 0; i < left; i++) {
                int v = live[i];
                if (centre[at + v] == v) {
                    cut[v] = 1;
                } else {
                    live[rest++] = v;
                }
            }
            left = rest;
        }
    }

    // p[i] is the cave from which cave i was dug. ops[i] is {1, v, a, r}, {2, v}, {3, v} or {4, v}.
    // Return the answers in order.
    static int[] firstPumping(int n, int[] p, int[][] ops) {
        int q = ops.length;
        int[] answers = new int[q];
        int count = 0;
        caves = n;
        none = 1050000000;
        centre = new int[17 * (n + 1)];
        away = new int[17 * (n + 1)];
        depth = new int[n + 1];
        span = new int[n + 1];
        int[] up = new int[n + 1];
        for (int v = 2; v <= n; v++) up[v] = p[v];
        split(n, up);
        base = new int[n + 1];
        width = new int[n + 1];
        int cells = 0;
        for (int c = 1; c <= n; c++) {
            width[c] = 1;
            while (width[c] <= span[c]) width[c] *= 2;
            base[c] = cells;
            cells += 2 * width[c];
        }
        wet = new int[cells];
        crew = new int[cells];
        best = new int[cells];
        many = new int[cells];
        heap = new int[cells];
        Arrays.fill(wet, 0, cells, none);
        Arrays.fill(crew, 0, cells, none);
        Arrays.fill(best, 0, cells, 2 * none);
        roundUp = 1;
        while (roundUp <= n) roundUp *= 2;
        crown = new int[2 * roundUp];
        Arrays.fill(crown, 0, 2 * roundUp, 2 * none);
        cost = new int[17 * q + 1];
        line = new int[17 * q + 1];
        one = new int[17 * q + 1];
        two = new int[17 * q + 1];
        tall = new int[17 * q + 1];
        gone = new int[q];
        nodes = 0;
        int[] here = new int[n + 1];  // the line in which the crew of a cave came
        for (int t = 0; t < q; t++) {
            int kind = ops[t][0], v = ops[t][1];
            if (kind == 1) here[v] = t;
            if (kind == 2) gone[here[v]] = 1;
            int a = ops[here[v]][2], r = ops[here[v]][3];
            for (int level = 0; level <= depth[v]; level++) {
                int c = centre[level * (n + 1) + v], d = away[level * (n + 1) + v];
                if (kind > 2) {
                    many[base[c] + width[c] + d] += kind == 3 ? 1 : -1;
                    refresh(c, d);
                    continue;
                }
                if (d > r) continue;
                int y = smaller(r - d, span[c]);  // the pipe that is left at the centre
                if (kind == 1) {
                    int cell = base[c] + width[c] + y;
                    nodes++;
                    cost[nodes] = a + d;
                    line[nodes] = t;
                    tall[nodes] = 1;
                    heap[cell] = join(heap[cell], nodes);
                }
                refresh(c, y);
            }
            answers[count++] = crown[1] < none ? crown[1] : -1;  // viz: line
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] need = {0, 4, 2, 2, 2};  // how many numbers a line of each kind has
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j < need[op[0]]; j++) op[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : firstPumping(n, p, ops)) text.append(x).append('\n');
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
