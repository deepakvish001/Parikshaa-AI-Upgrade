import java.io.*;
import java.util.*;

public class Main {
static int[] none, some, from, to;
static int edges;

static void edge(int x, int y) {
    if (edges == from.length) {
        from = Arrays.copyOf(from, edges * 2);
        to = Arrays.copyOf(to, edges * 2);
    }
    from[edges] = x;
    to[edges++] = y;
}

static boolean possible(int limit, int n, long[] start, long[] fin, int[] noise, int[] order) {
    for (int i = 0; i < n; i++)
        if (noise[2 * i] > limit && noise[2 * i + 1] > limit) return false;
    int m = 0;
    for (int w : order)
        if (noise[w] <= limit) m++;
    int[] live = new int[m];
    int c = 0;
    for (int w : order)
        if (noise[w] <= limit) live[c++] = w;
    int total = 2 * n + 2 * m;
    none = new int[2 * m];
    some = new int[2 * m];
    for (int v = 0; v < m; v++) {
        none[v] = 2 * n + v;
        some[v] = 2 * n + m + v;
        none[m + v] = live[v] ^ 1;
        some[m + v] = live[v];
    }
    from = new int[1024];
    to = new int[1024];
    edges = 0;
    for (int v = 1; v < m; v++)
        for (int k = 2 * v; k <= 2 * v + 1; k++) {
            edge(none[v], none[k]);
            edge(some[k], some[v]);
        }
    for (int w = 0; w < 2 * n; w++)
        if (noise[w] > limit) edge(w, w ^ 1);
    for (int i = 0; i < m; i++) {
        int w = live[i];
        int lo = i + 1, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (start[live[mid]] <= fin[w]) lo = mid + 1;
            else hi = mid;
        }
        for (int left = i + 1 + m, right = lo + m; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) {
                edge(w, none[left]);
                edge(some[left++], w ^ 1);
            }
            if ((right & 1) == 1) {
                edge(w, none[--right]);
                edge(some[right], w ^ 1);
            }
        }
    }
    int[] head = new int[total + 1], next = new int[edges];
    for (int e = 0; e < edges; e++) head[from[e] + 1]++;
    for (int i = 0; i < total; i++) head[i + 1] += head[i];
    int[] at = Arrays.copyOf(head, total);
    for (int e = 0; e < edges; e++) next[at[from[e]]++] = to[e];
    at = Arrays.copyOf(head, total);
    int[] seen = new int[total], low = new int[total], comp = new int[total], st = new int[total], path = new int[total];
    Arrays.fill(comp, -1);
    int clock = 0, parts = 0, size = 0, depth = 0;
    for (int root = 0; root < total; root++) {
        if (seen[root] != 0) continue;
        seen[root] = low[root] = ++clock;
        st[size++] = root;
        path[depth++] = root;
        while (depth > 0) {
            int x = path[depth - 1];
            if (at[x] < head[x + 1]) {
                int y = next[at[x]++];
                if (seen[y] == 0) {
                    seen[y] = low[y] = ++clock;
                    st[size++] = y;
                    path[depth++] = y;
                } else if (comp[y] < 0) low[x] = Math.min(low[x], seen[y]);
                continue;
            }
            depth--;
            if (depth > 0) low[path[depth - 1]] = Math.min(low[path[depth - 1]], low[x]);
            if (low[x] == seen[x]) {
                int y;
                do {
                    y = st[--size];
                    comp[y] = parts;
                } while (y != x);
                parts++;
            }
        }
    }
    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) return false;
    for (int v = 1; v < m; v++)
        if (comp[2 * n + v] == comp[2 * n + m + v]) return false;
    return true;
}

    // passes[i] = {d, a, p, b, q}. Return the smallest possible largest noise, or -1.
    static int minNoise(int n, int[][] passes) {
        long[] start = new long[2 * n], fin = new long[2 * n], keys = new long[2 * n];
        int[] noise = new int[2 * n], order = new int[2 * n];
        for (int i = 0; i < n; i++)
            for (int side = 0; side < 2; side++) {
                int w = 2 * i + side;
                start[w] = passes[i][1 + 2 * side];
                fin[w] = start[w] + passes[i][0] - 1;
                noise[w] = passes[i][2 + 2 * side];
                keys[w] = start[w] * 10000L + w;
            }
        Arrays.sort(keys);
        for (int i = 0; i < 2 * n; i++) order[i] = (int) (keys[i] % 10000L);
        int[] values = noise.clone();
        Arrays.sort(values);
        int lo = 0, hi = values.length - 1;
        if (!possible(values[hi], n, start, fin, noise, order)) return -1;  // viz: all
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (possible(values[mid], n, start, fin, noise, order)) hi = mid;  // viz: try
            else lo = mid + 1;
        }
        return values[lo];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] passes = new int[n][5];
        for (int[] row : passes)
            for (int j = 0; j < 5; j++) row[j] = in.nextInt();
        System.out.println(minNoise(n, passes));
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
