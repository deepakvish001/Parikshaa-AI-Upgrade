import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt = new int[1 << 21], to = new int[1 << 21], order, loud;
    static int edges, leaves, m;

    static void add(int a, int b) {
        nxt[edges] = head[a];
        head[a] = edges;
        to[edges++] = b;
    }

    static void both(int a, int b) {
        add(a, b);
        add(b ^ 1, a ^ 1);
    }

    static int node(int tree, int k) {
        if (k < leaves) return m + 2 * (tree * leaves + k);
        if (k - leaves >= m) return -1;
        int p = order[k - leaves];
        return tree == 0 || loud[p] == 1 ? p : -1;
    }

    static int[] components() {
        int size = head.length, clock = 0, found = 0, top = 0, depth = 0;
        int[] index = new int[size], low = new int[size], comp = new int[size], edge = head.clone(), st = new int[size], path = new int[size];
        java.util.Arrays.fill(comp, -1);
        for (int root = 0; root < size; root++) {
            if (index[root] != 0) continue;
            path[depth++] = root;
            while (depth > 0) {
                int x = path[depth - 1];
                if (index[x] == 0) {
                    index[x] = low[x] = ++clock;
                    st[top++] = x;
                }
                if (edge[x] >= 0) {
                    int y = to[edge[x]];
                    edge[x] = nxt[edge[x]];
                    if (index[y] == 0) path[depth++] = y;
                    else if (comp[y] < 0) low[x] = Math.min(low[x], index[y]);
                    continue;
                }
                depth--;
                if (depth > 0) low[path[depth - 1]] = Math.min(low[path[depth - 1]], low[x]);
                if (low[x] == index[x]) {
                    int y;
                    do {
                        y = st[--top];
                        comp[y] = found;
                    } while (y != x);
                    found++;
                }
            }
        }
        return comp;
    }

    // crews[i] = {s1, t1, s2, t2, loud}. Return n letters A or B, or "" if there is no way.
    static String bookSlots(int n, int[][] crews) {
        m = 2 * n;
        int[] start = new int[m], stop = new int[m];
        loud = new int[m];
        order = new int[m];
        long[] keys = new long[m];
        for (int p = 0; p < m; p++) {
            start[p] = crews[p / 2][2 * (p % 2)];
            stop[p] = crews[p / 2][2 * (p % 2) + 1];
            loud[p] = crews[p / 2][4];
            keys[p] = (long) start[p] << 20 | p;
        }
        java.util.Arrays.sort(keys);
        int[] begins = new int[m];
        for (int i = 0; i < m; i++) {
            order[i] = (int) (keys[i] & ((1 << 20) - 1));
            begins[i] = start[order[i]];
        }
        leaves = 1;
        while (leaves < m) leaves *= 2;
        head = new int[m + 4 * leaves];
        java.util.Arrays.fill(head, -1);
        edges = 0;
        for (int tree = 0; tree < 2; tree++)
            for (int k = 2; k < 2 * leaves; k++) {
                int child = node(tree, k);
                if (child >= 0) both(child, node(tree, k / 2));
            }
        for (int at = 0; at < m; at++) {
            int p = order[at];
            int tree = loud[p] == 1 ? 0 : 1;
            int low = 0, high = m;
            while (low < high) {
                int mid = (low + high) / 2;
                if (begins[mid] <= stop[p]) low = mid + 1;
                else high = mid;
            }
            int lo = leaves + at + 1;
            int hi = leaves + low;  // viz: block
            for (; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) {
                    int other = node(tree, lo++);
                    if (other >= 0) both(p, other ^ 1);
                }
                if ((hi & 1) == 1) {
                    int other = node(tree, --hi);
                    if (other >= 0) both(p, other ^ 1);
                }
            }
        }
        int[] comp = components();
        for (int x = 0; x < comp.length; x += 2)
            if (comp[x] == comp[x + 1]) return "";
        StringBuilder plan = new StringBuilder();
        for (int i = 0; i < n; i++) plan.append(comp[2 * i] < comp[2 * i + 1] ? 'A' : 'B');
        return plan.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] crews = new int[n][5];
        for (int[] c : crews)
            for (int k = 0; k < 5; k++) c[k] = in.nextInt();
        String plan = bookSlots(n, crews);
        System.out.println(plan.isEmpty() ? "NO" : "YES\n" + plan);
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
