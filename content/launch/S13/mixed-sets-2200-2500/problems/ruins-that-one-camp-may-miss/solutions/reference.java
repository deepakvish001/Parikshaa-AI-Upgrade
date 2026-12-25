import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] number, parent, depth, top, weight;
    static int[][] near;
    static boolean[] gone;
    static List<int[]> counts = new ArrayList<>();
    static int[][] chain;  // for each node: id of the piece's counts, id of its branch's counts or -1, distance, ...
    static int[] held, line, from, away;
    static int lineSize;

    static int[][] lists(int size, int[] a, int[] b, int many) {
        int[] deg = new int[size];
        for (int i = 0; i < many; i++) {
            deg[a[i]]++;
            deg[b[i]]++;
        }
        int[][] out = new int[size][];
        for (int u = 0; u < size; u++) out[u] = new int[deg[u]];
        for (int i = 0; i < many; i++) {
            out[a[i]][--deg[a[i]]] = b[i];
            out[b[i]][--deg[b[i]]] = a[i];
        }
        return out;
    }

    static void note(int u, int all, int branch, int dist) {
        if (chain[u] == null) chain[u] = new int[12];
        if (held[u] == chain[u].length) chain[u] = Arrays.copyOf(chain[u], 2 * held[u]);
        chain[u][held[u]++] = all;
        chain[u][held[u]++] = branch;
        chain[u][held[u]++] = dist;
    }

    static void spread(int start, int back, int dist) {
        lineSize = 1;
        line[0] = start;
        from[0] = back;
        away[0] = dist;
        for (int h = 0; h < lineSize; h++) {
            for (int v : near[line[h]]) {
                if (v == from[h] || gone[v]) continue;
                line[lineSize] = v;
                from[lineSize] = line[h];
                away[lineSize++] = away[h] + 1;
            }
        }
    }

    static void give(int v, int a, int now) {
        number[v] = now;
        parent[now] = a;
        depth[now] = depth[a] + 1;
        top[now] = now == a + 1 ? top[a] : now;
    }

    static void prepare(int[][] tunnels) {
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n - 1; i++) {
            a[i] = tunnels[i][0];
            b[i] = tunnels[i][1];
        }
        int[][] beside = lists(n + 1, a, b, n - 1);
        int[] order = new int[n], up = new int[n + 1], size = new int[n + 1];
        Arrays.fill(size, 1);
        order[0] = 1;
        int tail = 1;
        for (int h = 0; h < n; h++) {
            for (int v : beside[order[h]]) {
                if (v == up[order[h]]) continue;
                up[v] = order[h];
                order[tail++] = v;
            }
        }
        for (int h = n - 1; h >= 0; h--) size[up[order[h]]] += size[order[h]];
        number = new int[n + 1];
        parent = new int[n];
        depth = new int[n];
        top = new int[n];
        // new numbers in a walk that takes the largest child first: a heavy path has numbers in a row
        for (int u : order) {
            int now = number[u] + 1, heavy = 0;
            for (int v : beside[u]) if (v != up[u] && (heavy == 0 || size[v] > size[heavy])) heavy = v;
            if (heavy > 0) {
                give(heavy, number[u], now);
                now += size[heavy];
            }
            for (int v : beside[u]) {
                if (v == up[u] || v == heavy) continue;
                give(v, number[u], now);
                now += size[v];
            }
        }
        // the middle of the tunnel above ruin v is node n + v; distances count half tunnels
        a = new int[2 * n];
        b = new int[2 * n];
        int many = 0;
        for (int v = 1; v < n; v++) {
            a[many] = v;
            b[many++] = n + v;
            a[many] = parent[v];
            b[many++] = n + v;
        }
        near = lists(2 * n, a, b, many);
        gone = new boolean[2 * n];
        weight = new int[2 * n];
        chain = new int[2 * n][];
        held = new int[2 * n];
        line = new int[2 * n];
        from = new int[2 * n];
        away = new int[2 * n];
        int[] todo = new int[2 * n];
        int waiting = 1;
        while (waiting > 0) {
            spread(todo[--waiting], -1, 0);
            int centre = line[0];
            for (int h = 0; h < lineSize; h++) weight[line[h]] = 1;
            for (int h = lineSize - 1; h >= 0; h--) {
                if (2 * weight[line[h]] >= lineSize) {
                    centre = line[h];
                    break;
                }
                weight[from[h]] += weight[line[h]];
            }
            int all = counts.size();
            int[] sum = new int[lineSize + 1];
            counts.add(sum);
            sum[0] = centre < n ? 1 : 0;
            int longest = 1;
            note(centre, all, -1, 0);
            gone[centre] = true;
            for (int start : near[centre]) {
                if (gone[start]) continue;
                todo[waiting++] = start;
                spread(start, centre, 1);
                int[] branch = new int[away[lineSize - 1] + 1];
                for (int h = 0; h < lineSize; h++) {
                    if (line[h] < n) branch[away[h]]++;
                    note(line[h], all, counts.size(), away[h]);
                }
                for (int d = 0; d < branch.length; d++) sum[d] += branch[d];
                for (int d = 1; d < branch.length; d++) branch[d] += branch[d - 1];
                longest = Math.max(longest, branch.length);
                counts.add(branch);
            }
            sum = Arrays.copyOf(sum, longest);
            for (int d = 1; d < longest; d++) sum[d] += sum[d - 1];
            counts.set(all, sum);
        }
    }

    // how many ruins are at most far half tunnels from node u
    static long within(int u, int far) {
        long found = 0;
        for (int i = 0; i < held[u]; i += 3) {
            int rest = far - chain[u][i + 2];
            if (rest < 0) continue;
            int[] all = counts.get(chain[u][i]);
            found += all[Math.min(rest, all.length - 1)];
            if (chain[u][i + 1] < 0) continue;
            int[] branch = counts.get(chain[u][i + 1]);
            found -= branch[Math.min(rest, branch.length - 1)];
        }
        return found;
    }

    static int meet(int u, int v) {
        while (top[u] != top[v]) {
            if (top[u] > top[v]) u = parent[top[u]];
            else v = parent[top[v]];
        }
        return Math.min(u, v);
    }

    // the node `half` half tunnels above ruin v
    static int climb(int v, int half) {
        int steps = half / 2;
        while (v - top[v] < steps) {
            steps -= v - top[v] + 1;
            v = parent[top[v]];
        }
        return v - steps + (half % 2 == 1 ? n : 0);
    }

    static final int[] NOTHING = {0, -1};

    // the common part of two neighbourhoods {centre, reach in half tunnels}
    static int[] common(int[] one, int[] two) {
        int a = one[0], ra = one[1], b = two[0], rb = two[1];
        if (ra < 0 || rb < 0) return NOTHING;
        int halfA = a >= n ? 1 : 0, halfB = b >= n ? 1 : 0, u = a - halfA * n, v = b - halfB * n;
        int deepA = 2 * depth[u] - halfA, deepB = 2 * depth[v] - halfB;
        int high = Math.min(2 * depth[meet(u, v)], Math.min(deepA, deepB));
        int gap = deepA + deepB - 2 * high;
        if (gap > ra + rb) return NOTHING;
        if (ra >= gap + rb) return two;
        if (rb >= gap + ra) return one;
        int steps = (gap + ra - rb) / 2;  // from a towards b
        int centre = steps <= deepA - high ? climb(u, steps + halfA) : climb(v, gap - steps + halfB);
        return new int[] {centre, (ra + rb - gap) / 2};
    }

    // tunnels: pairs of ruins 1..n; nights[i]: ruin, reach, ruin, reach, ... Return the answers.
    static long[] safeRuins(int size, int[][] tunnels, int[][] nights) {
        n = size;
        prepare(tunnels);
        long[] answers = new long[nights.length];
        for (int night = 0; night < nights.length; night++) {
            int[] camps = nights[night];
            int k = camps.length / 2;
            int[][] parts = new int[k][], after = new int[k + 1][];  // after[i]: common part of the camps i, i + 1, ...
            for (int i = 0; i < k; i++) parts[i] = new int[] {number[camps[2 * i]], 2 * camps[2 * i + 1]};
            after[k] = new int[] {0, 4 * n};
            for (int i = k - 1; i > 0; i--) after[i] = common(parts[i], after[i + 1]);
            int[] before = {0, 4 * n};
            long found = 0;
            for (int i = 0; i < k; i++) {
                int[] rest = common(before, after[i + 1]);
                found += within(rest[0], rest[1]);  // viz: camp
                before = common(before, parts[i]);
            }
            answers[night] = found - (k - 1) * within(before[0], before[1]);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = in.nextInt(), q = in.nextInt();
        int[][] tunnels = new int[size - 1][];
        for (int i = 0; i < size - 1; i++) tunnels[i] = new int[] {in.nextInt(), in.nextInt()};
        int[][] nights = new int[q][];
        for (int i = 0; i < q; i++) {
            nights[i] = new int[2 * in.nextInt()];
            for (int j = 0; j < nights[i].length; j++) nights[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : safeRuins(size, tunnels, nights)) out.append(x).append('\n');
        System.out.print(out);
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
