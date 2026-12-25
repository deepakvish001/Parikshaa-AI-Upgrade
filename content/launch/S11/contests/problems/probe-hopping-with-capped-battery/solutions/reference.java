import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static long[][] down, up;

    static void join(long[][] t, int i, int f, int g) {
        long total = t[0][f];
        t[3][i] = Math.max(Math.max(t[3][f], t[3][g]), t[2][f] - total - t[1][g]);
        t[1][i] = Math.min(t[1][f], total + t[1][g]);
        t[2][i] = Math.max(t[2][f], total + t[2][g]);
        t[0][i] = total + t[0][g];
    }

    static void leaf(int i, long w) {
        for (long[][] t : new long[][][] {down, up}) {
            t[0][i] = t[1][i] = t[2][i] = w;
            t[3][i] = 0;
        }
    }

    static void pull(int i) {
        join(down, i, 2 * i, 2 * i + 1);
        join(up, i, 2 * i + 1, 2 * i);
    }
    // a[1..n]; an op is {1, x, v} or {2, u, v, c, s}. Return one number for each type 2.
    static List<Long> flyProbes(int n, int[] a, int[][] links, int[][] ops) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int[] e : links)
            for (int k = 0; k < 2; k++) {
                to[m] = e[1 - k];
                next[m] = head[e[k]];
                head[e[k]] = m++;
            }
        int[] parent = new int[n + 1], depth = new int[n + 1], order = new int[n];
        order[0] = 1;
        int count = 1;
        for (int h = 0; h < n; h++) {
            int x = order[h];
            for (int i = head[x]; i >= 0; i = next[i])
                if (to[i] != parent[x]) {
                    parent[to[i]] = x;
                    depth[to[i]] = depth[x] + 1;
                    order[count++] = to[i];
                }
        }
        int[] below = new int[n + 1], heavy = new int[n + 1], top = new int[n + 1], place = new int[n + 1], who = new int[n];
        Arrays.fill(below, 1);
        for (int i = n - 1; i > 0; i--) {
            int x = order[i], p = parent[x];
            below[p] += below[x];
            if (heavy[p] == 0 || below[x] > below[heavy[p]]) heavy[p] = x;
        }
        int at = 0;
        for (int x : order)
            if (x == 1 || heavy[parent[x]] != x)
                for (int y = x; y != 0; y = heavy[y]) {
                    top[y] = x;
                    place[y] = at;
                    who[at++] = y;
                }
        size = 1;
        while (size < n) size *= 2;
        down = new long[4][2 * size];
        up = new long[4][2 * size];
        for (int i = 0; i < n; i++) leaf(size + i, a[who[i]]);
        for (int i = size - 1; i > 0; i--) pull(i);
        List<Long> answers = new ArrayList<>();
        int[] nodes = new int[64], right = new int[64];
        for (int[] op : ops) {
            if (op[0] == 1) {
                int i = size + place[op[1]];
                leaf(i, op[2]);
                for (i /= 2; i > 0; i /= 2) pull(i);
                continue;
            }
            int u = op[1], v = op[2];
            long c = op[3], charge = op[4];
            List<int[]> route = new ArrayList<>(), falling = new ArrayList<>();
            while (top[u] != top[v]) {
                if (depth[top[u]] >= depth[top[v]]) {
                    route.add(new int[] {place[top[u]], place[u], 1});
                    u = parent[top[u]];
                } else {
                    falling.add(new int[] {place[top[v]], place[v], 0});
                    v = parent[top[v]];
                }
            }
            if (place[u] >= place[v]) route.add(new int[] {place[v], place[u], 1});
            else falling.add(new int[] {place[u], place[v], 0});
            Collections.reverse(falling);
            route.addAll(falling);
            boolean dead = false;
            for (int[] piece : route) {
                boolean backwards = piece[2] == 1;
                int k = 0, r = 0;
                for (int lo = piece[0] + size, hi = piece[1] + size + 1; lo < hi; lo /= 2, hi /= 2) {
                    if ((lo & 1) != 0) nodes[k++] = lo++;
                    if ((hi & 1) != 0) right[r++] = --hi;
                }
                while (r > 0) nodes[k++] = right[--r];
                long[][] t = backwards ? up : down;
                for (int j = 0; j < k && !dead; j++) {
                    int node = nodes[backwards ? k - 1 - j : j];
                    if (charge + t[1][node] >= 0 && t[3][node] <= c) {
                        charge = Math.min(charge + t[0][node], c + t[0][node] - t[2][node]);  // viz: pass
                        continue;
                    }
                    while (node < size) {
                        int first = backwards ? 2 * node + 1 : 2 * node;
                        if (charge + t[1][first] >= 0 && t[3][first] <= c) {
                            charge = Math.min(charge + t[0][first], c + t[0][first] - t[2][first]);
                            node = first ^ 1;
                        } else {
                            node = first;
                        }
                    }
                    charge = -who[node - size];  // viz: die
                    dead = true;
                }
                if (dead) break;
            }
            answers.add(charge);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), count = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[][] links = new int[n - 1][2];
        for (int[] e : links) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        int[][] ops = new int[count][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            for (int k = 1; k < (op[0] == 1 ? 3 : 5); k++) op[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : flyProbes(n, a, links, ops)) out.append(x).append('\n');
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
