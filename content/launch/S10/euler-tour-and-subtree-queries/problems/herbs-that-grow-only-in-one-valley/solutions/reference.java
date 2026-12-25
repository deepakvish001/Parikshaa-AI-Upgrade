import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] order, up, size, tin, depth, head, tree, mark, length;
    static int[][] places;

    // An event is {type, v, c} (c is 0 for type 2). Return the counts of the type 2 events.
    static List<Integer> localHerbs(int count, int[] parent, int[] start, int[][] events) {
        n = count;
        int[] herb = start.clone(), first = new int[n + 1], next = new int[n + 1], heavy = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = first[parent[v]];
            first[parent[v]] = v;
        }
        order = new int[n];
        up = parent.clone();
        up[1] = 0;
        size = new int[n + 1];
        tin = new int[n + 1];
        depth = new int[n + 1];
        head = new int[n + 1];
        tree = new int[n + 1];
        mark = new int[n + 1];
        length = new int[n + 1];
        places = new int[n + 1][4];
        int[] stack = new int[n + 1];
        int top = 0, len = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            order[len++] = v;
            for (int c = first[v]; c != 0; c = next[c]) stack[top++] = c;
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], p = up[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        for (int i = 0; i < n; i++) {
            int v = order[i];
            tin[v] = i + 1;
            head[v] = 1;
            if (v > 1) {
                depth[v] = depth[up[v]] + 1;
                head[v] = heavy[up[v]] == v ? head[up[v]] : v;
            }
            insert(herb[v], i + 1);
        }
        for (int kind = 1; kind <= n; kind++)
            if (length[kind] > 0) place(kind);
        List<Integer> answers = new ArrayList<>();
        for (int[] e : events) {
            int v = e[1], c = e[2];
            if (e[0] == 1) {
                int old = herb[v];
                int at = Arrays.binarySearch(places[old], 0, length[old], tin[v]);
                System.arraycopy(places[old], at + 1, places[old], at, --length[old] - at);
                insert(c, tin[v]);
                herb[v] = c;
                place(old);
                place(c);
            } else {
                answers.add(total(tin[v] + size[v] - 1) - total(tin[v] - 1));  // viz: ask
            }
        }
        return answers;
    }

    static void insert(int kind, int value) {
        if (length[kind] == places[kind].length) places[kind] = Arrays.copyOf(places[kind], 2 * length[kind]);
        int at = -Arrays.binarySearch(places[kind], 0, length[kind], value) - 1;
        System.arraycopy(places[kind], at, places[kind], at + 1, length[kind] - at);
        places[kind][at] = value;
        length[kind]++;
    }

    static int lca(int a, int b) {
        while (head[a] != head[b]) {
            if (depth[head[a]] < depth[head[b]]) {
                int t = a;
                a = b;
                b = t;
            }
            a = up[head[a]];
        }
        return depth[a] < depth[b] ? a : b;
    }

    static void add(int i, int value) {
        for (; i <= n; i += i & -i) tree[i] += value;
    }

    static int total(int i) {
        int result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    }

    static void place(int kind) {
        int now = length[kind] == 0 ? 0 : tin[lca(order[places[kind][0] - 1], order[places[kind][length[kind] - 1] - 1])];
        if (now != mark[kind]) {
            if (mark[kind] != 0) add(mark[kind], -1);
            if (now != 0) add(now, 1);
            mark[kind] = now;  // viz: mark
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt(), q = in.nextInt();
        int[] parent = new int[count + 1], herb = new int[count + 1];
        for (int v = 2; v <= count; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= count; v++) herb[v] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : localHerbs(count, parent, herb, events)) out.append(a).append('\n');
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
