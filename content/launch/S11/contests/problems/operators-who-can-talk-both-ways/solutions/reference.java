import java.io.*;
import java.util.*;

public class Main {
    static long countPairs(long[] items, int count, int[] bit) {
        // each item is range * 2^20 + depth
        Arrays.sort(items, 0, count);
        int size = 1;
        for (int i = 0; i < count; i++) size = Math.max(size, (int) (items[i] & 1048575) + 1);
        Arrays.fill(bit, 0, size + 1, 0);
        long total = 0;
        for (int i = count - 1; i >= 0; i--) {
            int reach = (int) (items[i] >> 20), d = (int) (items[i] & 1048575);
            for (int k = Math.min(reach - d + 1, size); k > 0; k -= k & -k) total += bit[k];
            for (int k = d + 1; k <= size; k += k & -k) bit[k]++;
        }
        return total;
    }

    // r[1..n] are the ranges, edges the tunnels. Return the number of pairs.
    static long talkingPairs(int n, int[] r, int[][] edges) {
        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int[] e : edges) {
            to[m] = e[1]; nxt[m] = head[e[0]]; head[e[0]] = m++;
            to[m] = e[0]; nxt[m] = head[e[1]]; head[e[1]] = m++;
        }
        boolean[] gone = new boolean[n + 1];
        int[] up = new int[n + 1], size = new int[n + 1], depth = new int[n + 1], bit = new int[n + 3];
        int[] order = new int[n], todo = new int[n + 1];
        long[] items = new long[n], branch = new long[n];
        int waiting = 0;
        todo[waiting++] = 1;
        long pairs = 0;
        while (waiting > 0) {
            int root = todo[--waiting];
            int total = 1;
            order[0] = root;
            up[root] = 0;
            for (int i = 0; i < total; i++) {
                int v = order[i];
                for (int e = head[v]; e >= 0; e = nxt[e]) {
                    int u = to[e];
                    if (u != up[v] && !gone[u]) {
                        up[u] = v;
                        order[total++] = u;
                    }
                }
            }
            for (int i = 0; i < total; i++) size[order[i]] = 1;
            int centre = root;
            for (int i = total - 1; i >= 0; i--) {
                int v = order[i];
                if (2 * size[v] >= total) {
                    centre = v;
                    break;
                }
                size[up[v]] += size[v];
            }
            gone[centre] = true;
            int all = 0;
            items[all++] = (long) r[centre] << 20;
            for (int c = head[centre]; c >= 0; c = nxt[c]) {
                int start = to[c];
                if (gone[start]) continue;
                todo[waiting++] = start;
                int count = 1, live = 0;
                order[0] = start;
                up[start] = centre;
                depth[start] = 1;
                for (int i = 0; i < count; i++) {
                    int v = order[i];
                    if (r[v] >= depth[v]) branch[live++] = ((long) r[v] << 20) | depth[v];
                    for (int e = head[v]; e >= 0; e = nxt[e]) {
                        int u = to[e];
                        if (u != up[v] && !gone[u]) {
                            up[u] = v;
                            depth[u] = depth[v] + 1;
                            order[count++] = u;
                        }
                    }
                }
                System.arraycopy(branch, 0, items, all, live);
                all += live;
                pairs -= countPairs(branch, live, bit);
            }
            pairs += countPairs(items, all, bit);  // viz: centre
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] r = new int[n + 1];
        for (int i = 1; i <= n; i++) r[i] = in.nextInt();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        System.out.println(talkingPairs(n, r, edges));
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
