import java.io.*;
import java.util.*;

public class Main {
    static int[] up, depth, head, line, where;
    static int climb(int x, int k) {
        while (depth[x] - depth[head[x]] < k) {
            k -= depth[x] - depth[head[x]] + 1;
            x = up[head[x]];
        }
        return line[where[x] - k];
    }

    // trails[i] is {a, b}, hikes[i] is {s, t}. Return one count per hike.
    static long[] bridgeChoices(int n, int[][] trails, int[][] hikes) {
        int[] first = new int[n + 1], next = new int[2 * trails.length], to = new int[2 * trails.length];
        Arrays.fill(first, -1);
        int e = 0;
        for (int[] p : trails) {
            to[e] = p[1];
            next[e] = first[p[0]];
            first[p[0]] = e++;
            to[e] = p[0];
            next[e] = first[p[1]];
            first[p[1]] = e++;
        }
        int total = 2 * n + 1;
        up = new int[total];
        int[] disc = new int[n + 1], low = new int[n + 1], from = new int[n + 1], held = new int[n + 1], todo = new int[n + 1];
        int[] at = first.clone();
        int clock = 1, blocks = n, hs = 0, ts = 1;
        disc[1] = low[1] = 1;
        todo[0] = 1;
        while (ts > 0) {
            int x = todo[ts - 1];
            if (at[x] >= 0) {
                int y = to[at[x]];
                at[x] = next[at[x]];
                if (disc[y] == 0) {
                    disc[y] = low[y] = ++clock;
                    from[y] = x;
                    held[hs++] = y;
                    todo[ts++] = y;
                } else if (y != from[x]) {
                    low[x] = Math.min(low[x], disc[y]);
                }
                continue;
            }
            ts--;
            int p = from[x];
            if (p == 0) continue;
            low[p] = Math.min(low[p], low[x]);
            if (low[x] >= disc[p]) {
                up[++blocks] = p;
                while (true) {
                    int y = held[--hs];
                    up[y] = blocks;
                    if (y == x) break;
                }
            }
        }
        int[] kid = new int[total], sib = new int[total];
        for (int x = 2; x <= blocks; x++) {
            sib[x] = kid[up[x]];
            kid[up[x]] = x;
        }
        int[] order = new int[blocks];
        order[0] = 1;
        depth = new int[total];
        int got = 1;
        for (int i = 0; i < blocks; i++)
            for (int y = kid[order[i]]; y != 0; y = sib[y]) {
                depth[y] = depth[order[i]] + 1;
                order[got++] = y;
            }
        int[] size = new int[total], weight = new int[total], heavy = new int[total];
        for (int i = blocks - 1; i >= 0; i--) {
            int x = order[i];
            size[x] += x <= n ? 1 : 0;
            weight[x] += 1;
            size[up[x]] += size[x];
            weight[up[x]] += weight[x];
        }
        for (int x : order)
            if (x != 1 && (heavy[up[x]] == 0 || weight[x] > weight[heavy[up[x]]])) heavy[up[x]] = x;
        head = new int[total];
        line = new int[blocks];
        where = new int[total];
        int[] stack = new int[total];
        int top = 1, len = 0;
        stack[0] = 1;
        while (top > 0) {
            int h = stack[--top];
            for (int x = h; x != 0; x = heavy[x]) {
                head[x] = h;
                where[x] = len;
                line[len++] = x;
                for (int y = kid[x]; y != 0; y = sib[y])
                    if (y != heavy[x]) stack[top++] = y;
            }
        }
        long[] result = new long[hikes.length];
        for (int i = 0; i < hikes.length; i++) {
            int s = hikes[i][0], t = hikes[i][1], a = s, b = t;
            while (head[a] != head[b]) {
                if (depth[head[a]] > depth[head[b]]) a = up[head[a]];
                else b = up[head[b]];
            }
            int meet = depth[a] < depth[b] ? a : b;
            int rise = depth[s] - depth[meet], dist = rise + depth[t] - depth[meet];
            long sides = 0;  // viz: hike
            if (dist >= 4) {
                sides = 1;
                for (int k = 0; k < 2; k++) {
                    int start = k == 1 ? t : s, far = k == 1 ? s : t, own = k == 1 ? dist - rise : rise;
                    int near = own >= 1 ? climb(start, 1) : climb(far, dist - 1);
                    int cut = own >= 2 ? climb(start, 2) : climb(far, dist - 2);
                    sides *= up[near] == cut ? size[near] : n - size[cut];
                }
            }
            result[i] = sides;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] trails = new int[m][2], hikes = new int[q][2];
        for (int[] p : trails) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        for (int[] p : hikes) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : bridgeChoices(n, trails, hikes)) out.append(x).append('\n');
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
