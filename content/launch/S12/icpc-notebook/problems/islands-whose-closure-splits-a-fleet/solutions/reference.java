import java.io.*;
import java.util.*;

public class Main {
    static int[] head, depth, parent;

    static int meet(int u, int v) {
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) { int t = u; u = v; v = t; }
            u = parent[head[u]];
        }
        return depth[u] < depth[v] ? u : v;
    }

    static ArrayList<ArrayList<Integer>> blockCut(int n, int[][] channels) {
        ArrayList<ArrayList<Integer>> near = new ArrayList<>(), tree = new ArrayList<>();
        for (int i = 0; i <= n; i++) { near.add(new ArrayList<>()); tree.add(new ArrayList<>()); }
        for (int[] c : channels) { near.get(c[0]).add(c[1]); near.get(c[1]).add(c[0]); }
        int[] low = new int[n + 1], seen = new int[n + 1], at = new int[n + 1], from = new int[n + 1];
        int[] stack = new int[n + 1], work = new int[n + 1];
        int top = 0, deep = 0, clock = 1;
        stack[top++] = 1;
        work[deep++] = 1;
        seen[1] = low[1] = 1;
        while (deep > 0) {
            int x = work[deep - 1];
            if (at[x] < near.get(x).size()) {
                int y = near.get(x).get(at[x]++);
                if (seen[y] == 0) {
                    seen[y] = low[y] = ++clock;
                    from[y] = x;
                    stack[top++] = y;
                    work[deep++] = y;
                } else {
                    low[x] = Math.min(low[x], seen[y]);
                }
                continue;
            }
            deep--;
            int p = from[x];
            if (p == 0) continue;
            low[p] = Math.min(low[p], low[x]);
            if (low[x] >= seen[p]) {
                int block = tree.size();
                tree.add(new ArrayList<>());
                tree.get(block).add(p);
                tree.get(p).add(block);
                int y;
                do {
                    y = stack[--top];
                    tree.get(y).add(block);
                    tree.get(block).add(y);
                } while (y != x);
            }
        }
        return tree;
    }

    // channels holds {u, v}, fleets holds arrays of islands. Return one count per fleet.
    static int[] splitters(int n, int[][] channels, int[][] fleets) {
        ArrayList<ArrayList<Integer>> tree = blockCut(n, channels);
        int all = tree.size();
        int[] mark = new int[all], above = new int[all], tin = new int[all], size = new int[all];
        int[] heavy = new int[all], order = new int[all], stack = new int[all];
        parent = new int[all];
        depth = new int[all];
        head = new int[all];
        for (int x = 1; x <= n; x++) mark[x] = tree.get(x).size() > 1 ? 1 : 0;
        above[1] = mark[1];
        int top = 0, placed = 0;
        stack[top++] = 1;
        while (top > 0) {
            int x = stack[--top];
            tin[x] = placed;
            order[placed++] = x;
            for (int y : tree.get(x))
                if (y != parent[x]) {
                    parent[y] = x;
                    depth[y] = depth[x] + 1;
                    above[y] = above[x] + mark[y];
                    stack[top++] = y;
                }
        }
        Arrays.fill(size, 1);
        for (int k = placed - 1; k > 0; k--) {
            int x = order[k], p = parent[x];
            size[p] += size[x];
            if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
        }
        for (int k = 0; k < placed; k++) {
            int x = order[k];
            if (head[x] == 0)
                for (int y = x; y != 0; y = heavy[y]) head[y] = x;
        }
        int[] answers = new int[fleets.length];
        for (int f = 0; f < fleets.length; f++) {
            int k = fleets[f].length;
            if (k < 2) continue;
            long[] keys = new long[k];
            for (int i = 0; i < k; i++) keys[i] = tin[fleets[f][i]] * 100000L + fleets[f][i];
            Arrays.sort(keys);
            int[] ships = new int[k];
            for (int i = 0; i < k; i++) ships[i] = (int) (keys[i] % 100000);
            long walk = 0;
            for (int i = 0; i < k; i++) {
                int u = ships[(i + k - 1) % k], v = ships[i];
                walk += above[u] + above[v] - 2 * above[meet(u, v)];
            }
            int high = meet(ships[0], ships[k - 1]);
            int total = (int) (walk / 2) + mark[high];
            for (int i = 0; i < k; i++) {
                int x = ships[i];
                if (mark[x] == 0) continue;
                if (x == high) {
                    if (meet(ships[1], ships[k - 1]) != x) total--;
                } else if (i == k - 1 || tin[ships[i + 1]] >= tin[x] + size[x]) {
                    total--;  // viz: end
                }
            }
            answers[f] = total;  // viz: fleet
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] channels = new int[m][2];
        for (int[] c : channels) { c[0] = in.nextInt(); c[1] = in.nextInt(); }
        int[][] fleets = new int[q][];
        for (int f = 0; f < q; f++) {
            fleets[f] = new int[in.nextInt()];
            for (int i = 0; i < fleets[f].length; i++) fleets[f][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int value : splitters(n, channels, fleets)) out.append(value).append('\n');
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
