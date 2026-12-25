import java.io.*;
import java.util.*;

public class Main {
    static long[] tree;

    static void push(int i, long d) {
        for (; i < tree.length; i += i & -i) tree[i] += d;
    }

    static void add(int left, int right, long x) {
        push(left, x);
        push(right + 1, -x);
    }

    static long at(int i) {
        long total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    // parent[i] is p_i for i >= 2; ops[k] is {1, u, v, x} or {2, w}. Return the answers.
    static List<Long> feltHeat(int n, int[] parent, int[][] ops) {
        int[] size = new int[n + 1], heavy = new int[n + 1], depth = new int[n + 1], head = new int[n + 1], pos = new int[n + 1];
        Arrays.fill(size, 1);
        for (int i = n; i > 1; i--) {
            int p = parent[i];
            size[p] += size[i];
            if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
        }
        int used = 0;
        for (int i = 1; i <= n; i++) {
            if (i > 1) {
                depth[i] = depth[parent[i]] + 1;
                if (heavy[parent[i]] == i) continue;
            }
            for (int v = i; v != 0; v = heavy[v]) {
                head[v] = i;
                pos[v] = ++used;
            }
        }
        tree = new long[n + 2];
        long[] light = new long[n + 1];
        List<Long> answers = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                int u = op[1], v = op[2], x = op[3];
                while (head[u] != head[v]) {
                    if (depth[head[u]] < depth[head[v]]) {
                        int t = u;
                        u = v;
                        v = t;
                    }
                    int top = head[u];
                    add(pos[top], pos[u], x);
                    light[parent[top]] += x;  // viz: climb
                    u = parent[top];
                }
                if (pos[u] > pos[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                add(pos[u], pos[v], x);  // viz: last
                if (u == head[u] && u > 1) light[parent[u]] += x;
            } else {
                int w = op[1];
                long total = at(pos[w]) + light[w];
                if (w > 1) total += at(pos[parent[w]]);
                if (heavy[w] != 0) total += at(pos[heavy[w]]);
                answers.add(total);  // viz: feel
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] ops = new int[q][];
        for (int k = 0; k < q; k++) {
            int type = in.nextInt();
            if (type == 1) ops[k] = new int[] {1, in.nextInt(), in.nextInt(), in.nextInt()};
            else ops[k] = new int[] {2, in.nextInt()};
        }
        StringBuilder out = new StringBuilder();
        for (long a : feltHeat(n, parent, ops)) out.append(a).append('\n');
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
