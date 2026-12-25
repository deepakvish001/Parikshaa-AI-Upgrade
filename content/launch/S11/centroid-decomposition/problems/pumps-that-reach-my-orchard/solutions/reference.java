import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to, up, pe, part, size;
    static boolean[] gone;
    static int total;

    static void graph(int n, int[] u, int[] v) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * n];
        to = new int[2 * n];
        up = new int[n + 1];
        pe = new int[n + 1];
        part = new int[n + 1];
        size = new int[n + 1];
        gone = new boolean[n + 1];
        for (int e = 0; e < n - 1; e++) {
            to[2 * e] = v[e];
            nxt[2 * e] = head[u[e]];
            head[u[e]] = 2 * e;
            to[2 * e + 1] = u[e];
            nxt[2 * e + 1] = head[v[e]];
            head[v[e]] = 2 * e + 1;
        }
    }

    static void walk(int root, int parent) {
        up[root] = parent;
        part[0] = root;
        total = 1;
        for (int i = 0; i < total; i++) {
            int x = part[i];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = k >> 1;
                    part[total++] = y;
                }
            }
        }
    }

    static int centreOf(int start) {
        walk(start, 0);
        for (int i = 0; i < total; i++) size[part[i]] = 1;
        for (int i = total - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * size[x] >= total) return x;
            size[up[x]] += size[x];
        }
        return start;
    }
    static List<int[]> trees = new ArrayList<>();

    static int covering(int g, int d) {
        int[] tree = trees.get(g);
        int sum = 0;
        for (int i = tree.length - 1 - d; i > 0; i &= i - 1) sum += tree[i];
        return sum;
    }

    static int[] reachingPumps(int n, int[] u, int[] v, int[] type, int[] x, int[] r) {
        graph(n, u, v);
        int deep = 18;
        int[][] whole = new int[deep][n + 1], own = new int[deep][n + 1], dist = new int[deep][n + 1];
        int[] levels = new int[n + 1], far = new int[n + 1], todo = new int[n + 1];
        trees.add(new int[1]);
        int left = 0;
        todo[left++] = 1;
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            int group = trees.size();
            trees.add(new int[total + 1]);
            whole[levels[c]++][c] = group;
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                far[c] = 0;
                walk(b, c);
                int mine = trees.size();
                trees.add(new int[total + 2]);
                for (int j = 0; j < total; j++) {
                    int y = part[j];
                    far[y] = far[up[y]] + 1;
                    whole[levels[y]][y] = group;
                    own[levels[y]][y] = mine;
                    dist[levels[y]++][y] = far[y];
                }
                todo[left++] = b;
            }
        }
        int[] now = new int[n + 1], answers = new int[type.length];
        Arrays.fill(now, -1);
        int made = 0;
        for (int j = 0; j < type.length; j++) {
            int at = x[j], kind = type[j];
            if (kind == 3) {
                int sum = 0;
                for (int k = 0; k < levels[at]; k++) {
                    sum += covering(whole[k][at], dist[k][at]);
                    if (own[k][at] > 0) sum -= covering(own[k][at], dist[k][at]);
                }
                answers[made++] = sum;
            } else {
                int next = kind == 1 ? r[j] : -1;
                for (int turn = 0; turn < 2; turn++) {
                    int reach = turn == 0 ? now[at] : next, sign = turn == 0 ? -1 : 1;
                    if (reach < 0) continue;
                    for (int k = 0; k < levels[at]; k++) {
                        int extra = reach - dist[k][at];
                        if (extra < 0) continue;
                        for (int g : new int[] {whole[k][at], own[k][at]}) {
                            if (g == 0) continue;
                            int[] tree = trees.get(g);
                            int size = tree.length - 1;
                            for (int i = size - Math.min(extra, size - 1); i <= size; i += i & -i) tree[i] += sign;
                        }
                    }
                }
                now[at] = next;
            }
            int live = now[at];  // viz: event
        }
        return Arrays.copyOf(answers, made);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], type = new int[q], x = new int[q], r = new int[q];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int j = 0; j < q; j++) {
            type[j] = in.nextInt();
            x[j] = in.nextInt();
            if (type[j] == 1) r[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int a : reachingPumps(n, u, v, type, x, r)) text.append(a).append('\n');
        System.out.print(text);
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
