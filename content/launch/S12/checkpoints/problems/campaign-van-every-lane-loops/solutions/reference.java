import java.io.*;
import java.util.*;

public class Main {
    static long[] mergeEnds(long[] a, long[] b) {
        return new long[] {a[0] + b[0], Math.min(a[0] + b[1], a[1] + b[0]),
            Math.min(a[0] + b[2], Math.min(a[1] + b[1], a[2] + b[0]))};
    }

    // lanes holds {u, v, w}. Return the smallest total length.
    static long shortestRound(int n, int[][] lanes) {
        int m = lanes.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m], len = new int[2 * m];
        int[] degree = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        long total = 0;
        int count = 0;
        for (int[] lane : lanes) {
            total += lane[2];
            for (int side = 0; side < 2; side++) {
                int u = lane[side], v = lane[1 - side];
                to[count] = v;
                len[count] = lane[2];
                next[count] = head[u];
                head[u] = count++;
                degree[u]++;
            }
        }
        int[] depth = new int[n + 1], parent = new int[n + 1], up = new int[n + 1], at = head.clone();
        boolean[] looped = new boolean[n + 1];
        java.util.Arrays.fill(depth, -1);
        java.util.List<java.util.List<int[]>> loops = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) loops.add(new java.util.ArrayList<>());
        int[] order = new int[n], stack = new int[n];
        int size = 1, top = 1;
        order[0] = 1;
        stack[0] = 1;
        depth[1] = 0;
        while (top > 0) {
            int v = stack[top - 1];
            int e = at[v];
            if (e < 0) {
                top--;
                continue;
            }
            at[v] = next[e];
            int u = to[e];
            if (depth[u] < 0) {
                depth[u] = depth[v] + 1;
                parent[u] = v;
                up[u] = len[e];
                order[size++] = u;
                stack[top++] = u;
            } else if (u != parent[v] && depth[u] < depth[v]) {
                int length = depth[v] - depth[u];
                int[] chain = new int[length + 1];
                int x = v;
                for (int j = length - 1; j >= 0; j--) {
                    chain[j] = x;
                    looped[x] = true;
                    x = parent[x];
                }
                chain[length] = len[e];
                loops.get(u).add(chain);
            }
        }
        long inf = 1L << 60;
        long[][] best = new long[n + 1][3];
        int[] odd = new int[n + 1];
        for (int v = 1; v <= n; v++) odd[v] = degree[v] & 1;
        java.util.List<java.util.List<Integer>> children = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) children.add(new java.util.ArrayList<>());
        for (int i = 1; i < n; i++)
            if (!looped[order[i]]) children.get(parent[order[i]]).add(order[i]);
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            long[] here = best[v];
            for (int c : children.get(v)) {
                long[] val = new long[3];
                for (int k = 0; k < 3; k++) val[k] = best[c][k] + (((odd[c] + k) & 1) == 1 ? up[c] : 0);
                here = mergeEnds(here, val);
                odd[v] ^= odd[c];
            }
            for (int[] chain : loops.get(v)) {
                int length = chain.length - 1;
                long[] state = {0, inf, inf, up[chain[0]], inf, inf};
                for (int j = 0; j < length; j++) {
                    int x = chain[j];
                    long w = j + 1 < length ? up[chain[j + 1]] : chain[length];
                    long[] now = {inf, inf, inf, inf, inf, inf};
                    for (int bit = 0; bit < 2; bit++)
                        for (int used = 0; used < 3; used++) {
                            long cost = state[bit * 3 + used];
                            if (cost >= inf) continue;
                            for (int k = 0; k + used < 3; k++) {
                                int turned = bit ^ odd[x] ^ (k & 1);
                                long value = cost + best[x][k] + (turned == 1 ? w : 0);
                                now[turned * 3 + used + k] = Math.min(now[turned * 3 + used + k], value);
                            }
                        }
                    state = now;
                    odd[v] ^= odd[x];
                }
                here = mergeEnds(here, new long[] {Math.min(state[0], state[3]), Math.min(state[1], state[4]),
                    Math.min(state[2], state[5])});
            }
            best[v] = here;  // viz: done
        }
        return total + best[1][2];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lanes = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) lanes[i][j] = in.nextInt();
        System.out.println(shortestRound(n, lanes));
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
