import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, head, tin, where, tree;
    static int n;

    static void mark(int k, int delta) {
        int a = where[k], b = where[k + 1];
        while (head[a] != head[b]) {
            if (head[a] > head[b]) a = parent[head[a]];
            else b = parent[head[b]];
        }
        for (int i = tin[Math.min(a, b)]; i <= n; i += i & -i) tree[i] += delta;
    }

    static int total(int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    static int[] answerDispatcher(int size, int[] up, int[] serial, int[][] queries) {
        n = size;
        parent = up;
        head = new int[n + 1];
        tin = new int[n + 1];
        where = new int[n + 1];
        tree = new int[n + 1];
        int[] sz = new int[n + 1], heavy = new int[n + 1], slot = new int[n + 1];
        java.util.Arrays.fill(sz, 1);
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            sz[p] += sz[v];
            if (heavy[p] == 0 || sz[v] > sz[heavy[p]]) heavy[p] = v;
        }
        head[1] = 1;
        tin[1] = 1;
        slot[1] = 2;
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            head[v] = heavy[p] == v ? head[p] : v;
            tin[v] = slot[p];
            slot[p] += sz[v];
            slot[v] = tin[v] + 1;
        }
        int[] value = serial.clone();
        for (int v = 1; v <= n; v++) where[value[v]] = v;
        for (int k = 1; k < n; k++) mark(k, 1);
        int[] answer = new int[queries.length];
        int count = 0;
        for (int[] query : queries) {
            int kind = query[0], u = query[1], v = query[2];
            if (kind == 2) {
                int inside = total(tin[u] + sz[u] - 1) - total(tin[u] - 1);
                answer[count++] = sz[u] - inside;  // viz: ask
                continue;
            }
            int a = value[u], b = value[v];
            int[] near = {a - 1, a, b - 1, b};
            java.util.Arrays.sort(near);
            for (int i = 0; i < 4; i++)
                if (near[i] >= 1 && near[i] < n && (i == 0 || near[i] != near[i - 1])) mark(near[i], -1);
            value[u] = b; value[v] = a;  // viz: swap
            where[a] = v;
            where[b] = u;
            for (int i = 0; i < 4; i++)
                if (near[i] >= 1 && near[i] < n && (i == 0 || near[i] != near[i - 1])) mark(near[i], 1);
        }
        return java.util.Arrays.copyOf(answer, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], serial = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= n; v++) serial[v] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : answerDispatcher(n, parent, serial, queries)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
