import java.io.*;
import java.util.*;

public class Main {
    static long paired(long[] reach, long[] dist, int k) {
        long[][] group = new long[k][];
        long[] keys = new long[k];
        for (int i = 0; i < k; i++) {
            group[i] = new long[] {reach[i], dist[i]};
            keys[i] = dist[i];
        }
        Arrays.sort(group, (a, b) -> Long.compare(b[0], a[0]));
        Arrays.sort(keys);
        int[] tree = new int[k + 1];
        long total = 0;
        for (long[] g : group) {
            long want = g[0] - g[1];
            int lo = 0, hi = k;
            while (lo < hi) {
                int m = (lo + hi) / 2;
                if (keys[m] <= want) lo = m + 1;
                else hi = m;
            }
            int found = 0;
            for (int i = lo; i > 0; i -= i & -i) found += tree[i];
            total += found;
            lo = 0;
            hi = k;
            while (lo < hi) {
                int m = (lo + hi) / 2;
                if (keys[m] < g[1]) lo = m + 1;
                else hi = m;
            }
            for (int i = lo + 1; i <= k; i += i & -i) tree[i]++;  // viz: meet
        }
        return total;
    }

    static long countPairs(int n, long[] r, int[][] edges) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], len = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int[] e : edges) {
            for (int s = 0; s < 2; s++) {
                to[m] = e[1 - s];
                len[m] = e[2];
                next[m] = head[e[s]];
                head[e[s]] = m++;
            }
        }
        boolean[] gone = new boolean[n + 1];
        int[] size = new int[n + 1], up = new int[n + 1], order = new int[n], roots = new int[n + 1];
        int[] stack = new int[n], back = new int[n], depth = new int[n];
        long[] reach = new long[n], dist = new long[n];
        int top = 0;
        roots[top++] = 1;
        long answer = 0;
        while (top > 0) {
            int root = roots[--top];
            int count = 1;
            order[0] = root;
            up[root] = 0;
            for (int h = 0; h < count; h++) {
                int at = order[h];
                for (int e = head[at]; e >= 0; e = next[e])
                    if (to[e] != up[at] && !gone[to[e]]) { up[to[e]] = at; order[count++] = to[e]; }
            }
            for (int i = 0; i < count; i++) size[order[i]] = 1;
            for (int i = count - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
            int middle = root;
            for (int i = count - 1; i >= 0; i--)
                if (size[order[i]] * 2 >= count) { middle = order[i]; break; }
            gone[middle] = true;
            reach[0] = r[middle];
            dist[0] = 0;
            int filled = 1;
            for (int e = head[middle]; e >= 0; e = next[e]) {
                int first = to[e];
                if (gone[first]) continue;
                int start = filled, s = 0;
                stack[s] = first;
                back[s] = middle;
                depth[s++] = len[e];
                while (s > 0) {
                    int at = stack[--s], from = back[s], d = depth[s];
                    reach[filled] = r[at];
                    dist[filled++] = d;
                    for (int f = head[at]; f >= 0; f = next[f]) {
                        if (to[f] != from && !gone[to[f]]) {
                            stack[s] = to[f];
                            back[s] = at;
                            depth[s++] = d + len[f];
                        }
                    }
                }
                answer -= paired(Arrays.copyOfRange(reach, start, filled), Arrays.copyOfRange(dist, start, filled), filled - start);
                roots[top++] = first;
            }
            answer += paired(reach, dist, filled);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] r = new long[n + 1];
        for (int i = 1; i <= n; i++) r[i] = in.nextLong();
        int[][] edges = new int[n - 1][3];
        for (int[] e : edges)
            for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        System.out.println(countPairs(n, r, edges));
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
