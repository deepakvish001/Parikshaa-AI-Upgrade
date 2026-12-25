import java.io.*;
import java.util.*;

public class Main {
    static int[] tree, dist, result, reach;

    static void process(int[] nodes, int from, int to, int sign) {
        int top = 0, k = 0;
        for (int i = from; i < to; i++) {
            int v = nodes[i];
            if (reach[v] >= dist[v]) {
                k++;
                top = Math.max(top, dist[v] + 1);
            }
        }
        long[] byD = new long[k];
        long[] byS = new long[k];
        k = 0;
        for (int i = from; i < to; i++) {
            int v = nodes[i];
            if (reach[v] >= dist[v]) {
                byD[k] = ((long) dist[v] << 32) | v;
                byS[k] = ((long) (reach[v] - dist[v]) << 32) | v;
                k++;
            }
        }
        java.util.Arrays.sort(byD);
        java.util.Arrays.sort(byS);
        java.util.Arrays.fill(tree, 0, top + 1, 0);
        int p = k - 1;
        for (int q = k - 1; q >= 0; q--) {
            int v = (int) byD[q];
            int d = dist[v];
            while (p >= 0 && (int) (byS[p] >>> 32) >= d) {
                for (int i = dist[(int) byS[p]] + 1; i <= top; i += i & -i) tree[i]++;
                p--;
            }
            int got = 0;
            for (int i = Math.min(reach[v] - d + 1, top); i > 0; i -= i & -i) got += tree[i];
            result[v] += sign * got;
        }
    }

    static int[] countPartners(int n, int[] a, int[] b, int[] r) {
        int[] head = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        int[] next = new int[2 * a.length];
        int[] to = new int[2 * a.length];
        int edges = 0;
        for (int i = 0; i < a.length; i++) {
            to[edges] = b[i];
            next[edges] = head[a[i]];
            head[a[i]] = edges++;
            to[edges] = a[i];
            next[edges] = head[b[i]];
            head[b[i]] = edges++;
        }
        reach = new int[n + 1];
        System.arraycopy(r, 0, reach, 1, n);
        tree = new int[n + 2];
        dist = new int[n + 1];
        result = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        boolean[] removed = new boolean[n + 1];
        int[] entries = new int[n + 1];
        int[] order = new int[n + 1];
        int waiting = 0;
        entries[waiting++] = 1;
        while (waiting > 0) {
            int start = entries[--waiting];
            parent[start] = 0;
            order[0] = start;
            int total = 1;
            for (int i = 0; i < total; i++) {
                int x = order[i];
                for (int e = head[x]; e >= 0; e = next[e]) {
                    int y = to[e];
                    if (y != parent[x] && !removed[y]) {
                        parent[y] = x;
                        order[total++] = y;
                    }
                }
            }
            for (int i = 0; i < total; i++) size[order[i]] = 1;
            int middle = 0;
            for (int i = total - 1; i >= 0; i--) {
                int x = order[i];
                if (middle == 0 && 2 * size[x] >= total) middle = x;
                if (parent[x] != 0) size[parent[x]] += size[x];
            }
            removed[middle] = true;
            dist[middle] = 0;
            order[0] = middle;
            int filled = 1;
            for (int e = head[middle]; e >= 0; e = next[e]) {
                int first = to[e];
                if (removed[first]) continue;
                int begin = filled;
                order[filled++] = first;
                parent[first] = middle;
                dist[first] = 1;
                for (int i = begin; i < filled; i++) {
                    int x = order[i];
                    for (int f = head[x]; f >= 0; f = next[f]) {
                        int y = to[f];
                        if (y != parent[x] && !removed[y]) {
                            parent[y] = x;
                            dist[y] = dist[x] + 1;
                            order[filled++] = y;
                        }
                    }
                }
                process(order, begin, filled, -1);
                entries[waiting++] = first;
            }
            process(order, 0, filled, 1);
            result[middle]--;  // viz: centre
        }
        return java.util.Arrays.copyOfRange(result, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        int[] a = new int[n - 1], b = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : countPartners(n, a, b, r)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
