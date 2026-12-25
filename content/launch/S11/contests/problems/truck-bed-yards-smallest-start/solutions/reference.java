import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = 1000000000000000000L;
    static final long[] NOTHING = {0, -FAR, FAR};

    // first f, then g; each is {a, lo, hi}
    static long[] join(long[] f, long[] g) {
        return new long[] {f[0] + g[0], Math.min(g[2], Math.max(g[1], f[1] + g[0])),
            Math.min(g[2], Math.max(g[1], f[2] + g[0]))};
    }

    static int base;
    static long[][] down, up;

    static long[] stretch(int left, int right, boolean backwards) {
        long[] low = NOTHING, high = NOTHING;
        for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) {
                low = backwards ? join(up[left], low) : join(low, down[left]);
                left++;
            }
            if ((right & 1) == 1) {
                --right;
                high = backwards ? join(high, up[right]) : join(down[right], high);
            }
        }
        return backwards ? join(high, low) : join(low, high);
    }

    // a and h are indexed 1..n, road i joins from[i] and to[i], op j is ops[j]. Return the answers of kind 2.
    static java.util.List<Long> answerTrips(int n, int[] a, int[] h, int[] from, int[] to, int[][] ops) {
        int[] start = new int[n + 1], nxt = new int[2 * n], end = new int[2 * n];
        java.util.Arrays.fill(start, -1);
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            end[edges] = to[i];
            nxt[edges] = start[from[i]];
            start[from[i]] = edges++;
            end[edges] = from[i];
            nxt[edges] = start[to[i]];
            start[to[i]] = edges++;
        }
        int[] parent = new int[n + 1], depth = new int[n + 1], order = new int[n];
        int[] size = new int[n + 1], heavy = new int[n + 1], head = new int[n + 1], pos = new int[n + 1];
        order[0] = 1;
        for (int i = 0, count = 1; i < n; i++) {
            int w = order[i];
            for (int e = start[w]; e >= 0; e = nxt[e]) {
                int z = end[e];
                if (z != parent[w]) {
                    parent[z] = w;
                    depth[z] = depth[w] + 1;
                    order[count++] = z;
                }
            }
        }
        java.util.Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) {
            int w = order[i], p = parent[w];
            size[p] += size[w];
            if (heavy[p] == 0 || size[w] > size[heavy[p]]) heavy[p] = w;
        }
        int used = 0;
        for (int w : order)
            if (w == 1 || heavy[parent[w]] != w)
                for (int z = w; z != 0; z = heavy[z]) {
                    head[z] = w;
                    pos[z] = used++;
                }
        base = 1;
        while (base < n) base *= 2;
        down = new long[2 * base][];
        up = new long[2 * base][];
        java.util.Arrays.fill(down, NOTHING);
        java.util.Arrays.fill(up, NOTHING);
        for (int w = 1; w <= n; w++) down[base + pos[w]] = up[base + pos[w]] = new long[] {a[w], 0, h[w]};
        for (int i = base - 1; i > 0; i--) {
            down[i] = join(down[2 * i], down[2 * i + 1]);
            up[i] = join(up[2 * i + 1], up[2 * i]);
        }
        java.util.List<Long> answers = new java.util.ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                int i = base + pos[op[1]];
                down[i] = up[i] = new long[] {op[2], 0, op[3]};
                for (i >>= 1; i > 0; i >>= 1) {
                    down[i] = join(down[2 * i], down[2 * i + 1]);
                    up[i] = join(up[2 * i + 1], up[2 * i]);  // viz: change
                }
                continue;
            }
            int u = op[1], v = op[2];
            long s = op[3];
            long[] first = NOTHING, last = NOTHING;
            while (head[u] != head[v]) {
                if (depth[head[u]] >= depth[head[v]]) {
                    first = join(first, stretch(pos[head[u]], pos[u], true));
                    u = parent[head[u]];
                } else {
                    last = join(stretch(pos[head[v]], pos[v], false), last);
                    v = parent[head[v]];
                }
            }
            if (depth[u] >= depth[v]) first = join(first, stretch(pos[v], pos[u], true));
            else first = join(first, stretch(pos[u], pos[v], false));
            long[] all = join(first, last);
            answers.add(all[2] < s ? -1L : all[1] >= s ? 0L : Math.max(0L, s - all[0]));  // viz: trip
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1], h = new int[n + 1];
        for (int w = 1; w <= n; w++) a[w] = in.nextInt();
        for (int w = 1; w <= n; w++) h[w] = in.nextInt();
        int[] from = new int[n - 1], to = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        int[][] ops = new int[q][4];
        for (int j = 0; j < q; j++)
            for (int k = 0; k < 4; k++) ops[j][k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : answerTrips(n, a, h, from, to, ops)) sb.append(x).append('\n');
        System.out.print(sb);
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
