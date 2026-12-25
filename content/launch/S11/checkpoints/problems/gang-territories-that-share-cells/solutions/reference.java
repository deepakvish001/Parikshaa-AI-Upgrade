import java.io.*;
import java.util.*;

public class Main {
    static int[] up, depthOf, headOf;

    static int meet(int a, int b) {
        while (headOf[a] != headOf[b]) {
            if (depthOf[headOf[a]] < depthOf[headOf[b]]) { int t = a; a = b; b = t; }
            a = up[headOf[a]];
        }
        return depthOf[a] < depthOf[b] ? a : b;
    }

    // edges[i] = {u, v}; gangs[i] holds the cells of gang i.
    static long clashingPairs(int n, int[][] edges, int[][] gangs) {
        int[] start = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(start, -1);
        int used = 0;
        for (int[] e : edges) {
            to[used] = e[1]; next[used] = start[e[0]]; start[e[0]] = used++;
            to[used] = e[0]; next[used] = start[e[1]]; start[e[1]] = used++;
        }
        up = new int[n + 1]; depthOf = new int[n + 1]; headOf = new int[n + 1];
        int[] order = new int[n], size = new int[n + 1], heavy = new int[n + 1], visit = new int[n + 1];
        order[0] = 1;
        for (int i = 0, tail = 1; i < n; i++) {
            int u = order[i];
            for (int e = start[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (v != up[u]) { up[v] = u; depthOf[v] = depthOf[u] + 1; order[tail++] = v; }
            }
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) {
            int u = order[i], p = up[u];
            size[p] += size[u];
            if (heavy[p] == 0 || size[u] > size[heavy[p]]) heavy[p] = u;
        }
        int[] todo = new int[n];
        todo[0] = 1;
        headOf[1] = 1;
        int height = 1, clock = 0;
        while (height > 0) {
            int u = todo[--height];
            visit[u] = clock++;
            for (int e = start[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (v != up[u] && v != heavy[u]) { headOf[v] = v; todo[height++] = v; }
            }
            if (heavy[u] != 0) { headOf[heavy[u]] = headOf[u]; todo[height++] = heavy[u]; }
        }
        int[] cover = new int[n + 1], tops = new int[n + 1], heads = new int[gangs.length];
        for (int g = 0; g < gangs.length; g++) {
            long[] keys = new long[gangs[g].length];
            for (int i = 0; i < keys.length; i++) keys[i] = ((long) visit[gangs[g][i]] << 20) | gangs[g][i];
            Arrays.sort(keys);
            int previous = (int) (keys[0] & 0xfffff), top = previous;
            cover[previous]++;
            for (int i = 1; i < keys.length; i++) {
                int cell = (int) (keys[i] & 0xfffff);
                int c = meet(previous, cell);
                cover[cell]++;
                cover[c]--;
                if (depthOf[c] < depthOf[top]) top = c;
                previous = cell;
            }
            cover[up[top]]--;  // viz: mark
            tops[top]++;
            heads[g] = top;
        }
        for (int i = n - 1; i > 0; i--) cover[up[order[i]]] += cover[order[i]];
        long total = 0;
        for (int top : heads) {
            total += cover[top] - 1;  // viz: count
        }
        for (long t : tops) total -= t * (t - 1) / 2;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) { e[0] = in.nextInt(); e[1] = in.nextInt(); }
        int[][] gangs = new int[m][];
        for (int g = 0; g < m; g++) {
            gangs[g] = new int[in.nextInt()];
            for (int i = 0; i < gangs[g].length; i++) gangs[g][i] = in.nextInt();
        }
        System.out.println(clashingPairs(n, edges, gangs));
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
