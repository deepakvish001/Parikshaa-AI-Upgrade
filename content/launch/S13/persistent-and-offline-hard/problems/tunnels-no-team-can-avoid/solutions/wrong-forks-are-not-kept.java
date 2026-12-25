import java.io.*;
import java.util.*;

public class Main {
    static int[] answers;
    static int done;

    static int find(int[] group, int x) {
        while (group[x] != x) {
            group[x] = group[group[x]];
            x = group[x];
        }
        return x;
    }

    // A stretch [l, r) of events, a forest of lasting tunnels (u, v, length) on `size` places, the tunnels
    // (u, v, from, to) that change inside and the questions (t, a, b) inside. The arrays are flat.
    static void solve(int l, int r, int size, int[] forest, int[] moving, int[] asks) {
        if (asks.length == 0) return;
        int[] lasting = Arrays.copyOf(forest, forest.length + moving.length);
        int[] rest = new int[moving.length];
        int used = forest.length, left = 0;
        for (int k = 0; k < moving.length; k += 4) {
            if (moving[k + 2] <= l && moving[k + 3] >= r) {
                lasting[used++] = moving[k];
                lasting[used++] = moving[k + 1];
                lasting[used++] = 1;
            } else {
                System.arraycopy(moving, k, rest, left, 4);
                left += 4;
            }
        }
        int edges = used / 3;
        // 1. a spanning forest of the lasting tunnels
        int[] start = new int[size + 2], near = new int[2 * edges];
        for (int i = 0; i < edges; i++) {
            start[lasting[3 * i] + 1]++;
            start[lasting[3 * i + 1] + 1]++;
        }
        for (int x = 1; x <= size; x++) start[x] += start[x - 1];
        int[] fill = start.clone();
        for (int i = 0; i < edges; i++) {
            near[fill[lasting[3 * i]]++] = i;
            near[fill[lasting[3 * i + 1]]++] = i;
        }
        int[] up = new int[size], upLength = new int[size], depth = new int[size], order = new int[size];
        Arrays.fill(up, -1);
        Arrays.fill(depth, -1);
        boolean[] inForest = new boolean[edges], keep = new boolean[size];
        int tail = 0;
        for (int root = 0; root < size; root++) {
            if (depth[root] >= 0) continue;
            depth[root] = 0;
            int head = tail;
            order[tail++] = root;
            while (head < tail) {
                int u = order[head++];
                for (int k = start[u]; k < start[u + 1]; k++) {
                    int i = near[k], v = lasting[3 * i] ^ lasting[3 * i + 1] ^ u;
                    if (depth[v] >= 0) continue;
                    depth[v] = depth[u] + 1;
                    up[v] = u;
                    upLength[v] = lasting[3 * i + 2];
                    inForest[i] = true;
                    order[tail++] = v;
                }
            }
        }
        // 2. every other tunnel closes a ring: glue the ring into its highest place
        int[] group = new int[size];
        for (int x = 0; x < size; x++) group[x] = x;
        for (int i = 0; i < edges; i++) {
            if (inForest[i]) continue;
            int u = find(group, lasting[3 * i]), v = find(group, lasting[3 * i + 1]);
            while (u != v) {
                if (depth[u] < depth[v]) {
                    int swap = u;
                    u = v;
                    v = swap;
                }
                group[u] = find(group, up[u]);
                u = group[u];
            }
        }
        // 3. keep the named places and the forks between them, and turn chains into one long tunnel
        for (int k = 0; k < left; k += 4) {
            rest[k] = find(group, rest[k]);
            rest[k + 1] = find(group, rest[k + 1]);
            keep[rest[k]] = keep[rest[k + 1]] = true;
        }
        for (int k = 0; k < asks.length; k += 3) {
            asks[k + 1] = find(group, asks[k + 1]);
            asks[k + 2] = find(group, asks[k + 2]);
            keep[asks[k + 1]] = keep[asks[k + 2]] = true;
        }
        int[] hang = new int[size], hangLength = new int[size], thin = new int[3 * size];
        Arrays.fill(hang, -1);
        int slim = 0;
        for (int k = size - 1; k >= 0; k--) {
            int x = order[k];
            if (group[x] != x || up[x] < 0 || !keep[x] && hang[x] < 0) continue;
            int y = keep[x] ? x : hang[x];
            int length = upLength[x] + (keep[x] ? 0 : hangLength[x]);
            int p = find(group, up[x]);
            if (!keep[p]) {
                if (hang[p] < 0) {
                    hang[p] = y;
                    hangLength[p] = length;
                    continue;
                }
                thin[slim++] = hang[p];
                thin[slim++] = y;
                thin[slim++] = hangLength[p] + length;
                continue;
            }
            thin[slim++] = p;
            thin[slim++] = y;
            thin[slim++] = length;
        }
        if (r - l == 1) {
            int answer = 0;
            for (int k = 2; k < slim; k += 3) answer += thin[k];
            if (slim == 0 && asks[1] != asks[2]) answer = -1;
            answers[done++] = answer;  // viz: ask
            return;
        }
        int[] name = new int[size];
        int many = 0, mid = (l + r) / 2;
        for (int x = 0; x < size; x++) if (keep[x]) name[x] = many++;
        for (int k = 0; k < slim; k += 3) {
            thin[k] = name[thin[k]];
            thin[k + 1] = name[thin[k + 1]];
        }
        thin = Arrays.copyOf(thin, slim);
        int[] early = new int[left], late = new int[left];
        int s = 0, e = 0;
        for (int k = 0; k < left; k += 4) {
            rest[k] = name[rest[k]];
            rest[k + 1] = name[rest[k + 1]];
            if (rest[k + 2] < mid) {
                System.arraycopy(rest, k, early, s, 4);
                s += 4;
            }
            if (rest[k + 3] > mid) {
                System.arraycopy(rest, k, late, e, 4);
                e += 4;
            }
        }
        int cut = 0;
        for (int k = 0; k < asks.length; k += 3) {
            asks[k + 1] = name[asks[k + 1]];
            asks[k + 2] = name[asks[k + 2]];
            if (asks[k] < mid) cut = k + 3;
        }
        solve(l, mid, many, thin, Arrays.copyOf(early, s), Arrays.copyOfRange(asks, 0, cut));
        solve(mid, r, many, thin, Arrays.copyOf(late, e), Arrays.copyOfRange(asks, cut, asks.length));
    }

    // tunnels[i] = {a, b}. events[t] = {1, a, b}, {2, i} or {3, a, b}. Return the answers in order.
    static int[] weakTunnels(int n, int[][] tunnels, int[][] events) {
        int q = events.length, m = tunnels.length;
        int[] life = new int[4 * (m + q)], asks = new int[3 * q];
        int made = 0, asked = 0;
        for (int[] t : tunnels) {
            life[4 * made] = t[0];
            life[4 * made + 1] = t[1];
            life[4 * made++ + 3] = q;
        }
        for (int t = 0; t < q; t++) {
            int[] e = events[t];
            if (e[0] == 1) {
                life[4 * made] = e[1];
                life[4 * made + 1] = e[2];
                life[4 * made + 2] = t;
                life[4 * made++ + 3] = q;
            } else if (e[0] == 2) {
                life[4 * (e[1] - 1) + 3] = t;
            } else {
                asks[asked++] = t;
                asks[asked++] = e[1];
                asks[asked++] = e[2];
            }
        }
        answers = new int[asked / 3];
        done = 0;
        solve(0, q, n + 1, new int[0], Arrays.copyOf(life, 4 * made), Arrays.copyOf(asks, asked));
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tunnels = new int[m][2], events = new int[q][];
        for (int[] t : tunnels) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt(), x = in.nextInt();
            events[i] = kind == 2 ? new int[] {kind, x} : new int[] {kind, x, in.nextInt()};
        }
        StringBuilder out = new StringBuilder();
        for (int x : weakTunnels(n, tunnels, events)) out.append(x).append('\n');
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
