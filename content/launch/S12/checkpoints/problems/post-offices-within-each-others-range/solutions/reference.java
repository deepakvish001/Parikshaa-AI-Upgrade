import java.io.*;
import java.util.*;

public class Main {
    static long[] reach;
    static int[] partners;

    static void countGroup(int[] node, long[] dist, int from, int to, int sign) {
        int m = 0;
        for (int i = from; i < to; i++) if (reach[node[i]] >= dist[i]) m++;
        long[][] points = new long[m][];
        long[][] asks = new long[m][];
        long[] values = new long[m];
        int k = 0;
        for (int i = from; i < to; i++) {
            long room = reach[node[i]] - dist[i];
            if (room < 0) continue;
            points[k] = new long[] {dist[i], room};
            asks[k] = new long[] {room, dist[i], node[i]};
            values[k++] = room;
        }
        Arrays.sort(points, (a, b) -> Long.compare(a[0], b[0]));
        Arrays.sort(asks, (a, b) -> Long.compare(a[0], b[0]));
        Arrays.sort(values);
        int[] fen = new int[m + 1];
        int added = 0;
        for (long[] ask : asks) {
            while (added < m && points[added][0] <= ask[0]) {
                for (int at = lower(values, points[added][1]) + 1; at <= m; at += at & -at) fen[at]++;
                added++;
            }
            int smaller = 0;
            for (int at = lower(values, ask[1]); at > 0; at -= at & -at) smaller += fen[at];
            partners[(int) ask[2]] += sign * (added - smaller);
        }
    }

    static int lower(long[] a, long x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // r[i] is the range of office i + 1; edges holds {u, v, w}. Return n counts.
    static int[] mailPartners(int n, long[] r, int[][] edges) {
        reach = new long[n + 1];
        for (int i = 0; i < n; i++) reach[i + 1] = r[i];
        partners = new int[n + 1];
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], len = new int[2 * n];
        Arrays.fill(head, -1);
        int used = 0;
        for (int[] e : edges) {
            to[used] = e[1]; len[used] = e[2]; next[used] = head[e[0]]; head[e[0]] = used++;
            to[used] = e[0]; len[used] = e[2]; next[used] = head[e[1]]; head[e[1]] = used++;
        }
        boolean[] removed = new boolean[n + 1];
        int[] parent = new int[n + 1], size = new int[n + 1], roots = new int[n + 1];
        int[] order = new int[n], node = new int[n];
        long[] dist = new long[n];
        int top = 0;
        roots[top++] = 1;
        while (top > 0) {
            int root = roots[--top];
            parent[root] = 0;
            order[0] = root;
            int total = 1;
            for (int i = 0; i < total; i++) {
                int u = order[i];
                for (int e = head[u]; e >= 0; e = next[e])
                    if (to[e] != parent[u] && !removed[to[e]]) { parent[to[e]] = u; order[total++] = to[e]; }
            }
            for (int i = 0; i < total; i++) size[order[i]] = 1;
            int centre = root;
            for (int i = total - 1; i >= 0; i--) {
                int u = order[i];
                if (2 * size[u] >= total) { centre = u; break; }
                size[parent[u]] += size[u];
            }
            node[0] = centre;
            dist[0] = 0;
            int filled = 1;
            countGroup(node, dist, 0, 1, -1);
            for (int first = head[centre]; first >= 0; first = next[first]) {
                if (removed[to[first]]) continue;
                int start = filled;
                node[filled] = to[first];
                dist[filled++] = len[first];
                parent[to[first]] = centre;
                for (int i = start; i < filled; i++) {
                    int u = node[i];
                    for (int e = head[u]; e >= 0; e = next[e])
                        if (to[e] != parent[u] && !removed[to[e]]) {
                            parent[to[e]] = u;
                            node[filled] = to[e];
                            dist[filled++] = dist[i] + len[e];
                        }
                }
                countGroup(node, dist, start, filled, -1);
            }
            countGroup(node, dist, 0, filled, 1);
            removed[centre] = true;  // viz: centre
            for (int e = head[centre]; e >= 0; e = next[e])
                if (!removed[to[e]]) roots[top++] = to[e];
        }
        return Arrays.copyOfRange(partners, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] r = new long[n];
        for (int i = 0; i < n; i++) r[i] = in.nextLong();
        int[][] edges = new int[n - 1][];
        for (int i = 0; i < n - 1; i++) edges[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (int x : mailPartners(n, r, edges)) out.append(x).append(' ');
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
