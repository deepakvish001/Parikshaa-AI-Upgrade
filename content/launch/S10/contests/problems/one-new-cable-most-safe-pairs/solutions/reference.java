import java.io.*;
import java.util.*;

public class Main {
    static long safestPairs(int n, int[][] cables) {
        int m = cables.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int e = 0; e < m; e++) {
            for (int side = 0; side < 2; side++) {
                int h = 2 * e + side;
                int u = cables[e][side];
                to[h] = cables[e][1 - side];
                next[h] = head[u];
                head[u] = h;
            }
        }
        int[] tin = new int[n + 1], low = new int[n + 1], par = new int[n + 1], used = new int[n + 1];
        int[] order = new int[n], stack = new int[n];
        java.util.Arrays.fill(used, -1);
        order[0] = 1;
        stack[0] = 1;
        tin[1] = low[1] = 1;
        int seen = 1, top = 1;
        while (top > 0) {
            int v = stack[top - 1];
            int h = head[v];
            if (h >= 0) {
                head[v] = next[h];
                int u = to[h], e = h / 2;
                if (e == used[v]) continue;
                if (tin[u] > 0) {
                    low[v] = Math.min(low[v], tin[u]);
                } else {
                    order[seen++] = u;
                    tin[u] = low[u] = seen;
                    par[u] = v;
                    used[u] = e;
                    stack[top++] = u;
                }
            } else {
                top--;
                if (par[v] > 0) low[par[v]] = Math.min(low[par[v]], low[v]);
            }
        }
        int[] comp = new int[n + 1], size = new int[n];
        int[] th = new int[n], tn = new int[2 * n], tt = new int[2 * n], deg = new int[n];
        java.util.Arrays.fill(th, -1);
        int k = 0, links = 0;
        for (int v : order) {
            if (low[v] == tin[v]) {
                comp[v] = k++;
                if (v != 1) {
                    int a = comp[par[v]], b = comp[v];
                    tt[links] = b;
                    tn[links] = th[a];
                    th[a] = links++;
                    tt[links] = a;
                    tn[links] = th[b];
                    th[b] = links++;
                    deg[a]++;
                    deg[b]++;
                }
            } else {
                comp[v] = comp[par[v]];
            }
            size[comp[v]] += 1;  // viz: piece
        }
        long already = 0, best = 0;
        for (int i = 0; i < k; i++) already += (long) size[i] * (size[i] - 1) / 2;
        boolean[] done = new boolean[k];
        int[] todo = new int[k + 1], below = new int[k], heavy = new int[k], from = new int[k], nodes = new int[k], walk = new int[k];
        long[] sum = new long[k], pairs = new long[k], endS = new long[k], endQ = new long[k], xs = new long[k];
        int[] branch = new int[k + 1];
        long[] slope = new long[4 * k + 4], base = new long[4 * k + 4];
        int waiting = 1;
        while (waiting > 0) {
            int start = todo[--waiting];
            int total = 1;
            nodes[0] = start;
            from[start] = -1;
            for (int i = 0; i < total; i++) {
                int v = nodes[i];
                below[v] = 1;
                heavy[v] = 0;
                for (int h = th[v]; h >= 0; h = tn[h]) {
                    int u = tt[h];
                    if (u != from[v] && !done[u]) {
                        from[u] = v;
                        nodes[total++] = u;
                    }
                }
            }
            int centre = -1;
            for (int i = total - 1; i >= 0; i--) {
                int v = nodes[i], p = from[v];
                if (centre < 0 && Math.max(heavy[v], total - below[v]) * 2 <= total) centre = v;
                if (p >= 0) {
                    below[p] += below[v];
                    heavy[p] = Math.max(heavy[p], below[v]);
                }
            }
            done[centre] = true;
            long extra = size[centre];
            int count = 0, branches = 0;
            for (int f = th[centre]; f >= 0; f = tn[f]) {
                int first = tt[f];
                if (done[first]) continue;
                todo[waiting++] = first;
                branch[branches++] = count;
                walk[0] = first;
                from[first] = centre;
                sum[first] = size[first];
                pairs[first] = 0;
                int length = 1;
                for (int i = 0; i < length; i++) {
                    int v = walk[i];
                    boolean leaf = true;
                    for (int h = th[v]; h >= 0; h = tn[h]) {
                        int u = tt[h];
                        if (u != from[v] && !done[u]) {
                            leaf = false;
                            from[u] = v;
                            sum[u] = sum[v] + size[u];
                            pairs[u] = pairs[v] + sum[v] * size[u];
                            walk[length++] = u;
                        }
                    }
                    if (leaf && deg[v] == 1) {
                        endS[count] = sum[v];
                        endQ[count] = pairs[v];
                        count++;
                    }
                }
            }
            if (branches == 0) continue;
            branch[branches] = count;
            System.arraycopy(endS, 0, xs, 0, count);
            java.util.Arrays.sort(xs, 0, count);
            int len = 0;
            for (int i = 0; i < count; i++)
                if (len == 0 || xs[i] != xs[len - 1]) xs[len++] = xs[i];
            java.util.Arrays.fill(slope, 0, 4 * len, 0);
            java.util.Arrays.fill(base, 0, 4 * len, 0);
            for (int g = 0; g < branches; g++) {
                for (int i = branch[g]; i < branch[g + 1]; i++) {
                    long s = endS[i], most = 0;
                    int lo = 0, hi = len - 1, node = 1;
                    while (true) {
                        most = Math.max(most, slope[node] * s + base[node]);
                        if (lo == hi) break;
                        int mid = (lo + hi) / 2;
                        if (s <= xs[mid]) {
                            node = 2 * node;
                            hi = mid;
                        } else {
                            node = 2 * node + 1;
                            lo = mid + 1;
                        }
                    }
                    best = Math.max(best, most + endQ[i] + extra * s);
                }
                for (int i = branch[g]; i < branch[g + 1]; i++) {
                    long a = endS[i], b = endQ[i] + extra * endS[i];
                    int lo = 0, hi = len - 1, node = 1;
                    while (true) {
                        int mid = (lo + hi) / 2;
                        if (a * xs[mid] + b > slope[node] * xs[mid] + base[node]) {
                            long swapA = slope[node], swapB = base[node];
                            slope[node] = a;
                            base[node] = b;
                            a = swapA;
                            b = swapB;
                        }
                        if (lo == hi) break;
                        if (a * xs[lo] + b > slope[node] * xs[lo] + base[node]) {
                            node = 2 * node;
                            hi = mid;
                        } else {
                            node = 2 * node + 1;
                            lo = mid + 1;
                        }
                    }
                }
            }
        }
        return already + best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] cables = new int[m][2];
        for (int i = 0; i < m; i++) {
            cables[i][0] = in.nextInt();
            cables[i][1] = in.nextInt();
        }
        System.out.println(safestPairs(n, cables));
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
