import java.io.*;
import java.util.*;

public class Main {
    static long[] xs, slope, base, lazy;
    static int[] left, right;
    static int used;

    static void add(int node, long value) {
        if (node == 0) return;
        base[node] += value;
        lazy[node] += value;
    }

    static void push(int node) {
        if (lazy[node] == 0) return;
        add(left[node], lazy[node]);
        add(right[node], lazy[node]);
        lazy[node] = 0;
    }

    static int insert(int node, int lo, int hi, long m, long b) {
        if (node == 0) {
            used++;
            slope[used] = m;
            base[used] = b;
            return used;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (m * xs[mid] + b < slope[node] * xs[mid] + base[node]) {
            long t = m; m = slope[node]; slope[node] = t;
            t = b; b = base[node]; base[node] = t;
        }
        if (lo < hi) {
            if (m * xs[lo] + b < slope[node] * xs[lo] + base[node]) left[node] = insert(left[node], lo, mid, m, b);
            else if (m * xs[hi] + b < slope[node] * xs[hi] + base[node]) right[node] = insert(right[node], mid + 1, hi, m, b);
        }
        return node;
    }

    static int merge(int a, int c, int lo, int hi) {
        if (a == 0 || c == 0) return a != 0 ? a : c;
        push(a);
        push(c);
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            left[a] = merge(left[a], left[c], lo, mid);
            right[a] = merge(right[a], right[c], mid + 1, hi);
        }
        return insert(a, lo, hi, slope[c], base[c]);
    }

    static long desiltCost(int n, int[] parent, long[] w, long[] s, long[] g) {
        long[] all = Arrays.copyOfRange(w, 1, n + 1);
        Arrays.sort(all);
        int size = 0;
        for (int i = 0; i < n; i++) if (size == 0 || all[i] != all[size - 1]) all[size++] = all[i];
        xs = Arrays.copyOf(all, size);
        int room = 25 * n + 5;
        slope = new long[room];
        base = new long[room];
        lazy = new long[room];
        left = new int[room];
        right = new int[room];
        used = 0;
        long[] below = new long[n + 1], dp = new long[n + 1];
        int[] root = new int[n + 1], head = new int[n + 1], next = new int[n + 1];
        for (int i = n; i >= 2; i--) {
            next[i] = head[parent[i]];
            head[parent[i]] = i;
        }
        for (int v = n; v >= 1; v--) {
            int tree = 0;
            for (int c = head[v]; c != 0; c = next[c]) {
                add(root[c], below[v] - dp[c]);
                tree = merge(tree, root[c], 0, size - 1);
            }
            tree = insert(tree, 0, size - 1, s[v], g[v] + below[v]);
            root[v] = tree;
            int at = Arrays.binarySearch(xs, w[v]);
            long x = w[v], best = Long.MAX_VALUE;
            int node = tree, lo = 0, hi = size - 1;
            while (node != 0) {
                push(node);
                best = Math.min(best, slope[node] * x + base[node]);
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    node = left[node];
                    hi = mid;
                } else {
                    node = right[node];
                    lo = mid + 1;
                }
            }
            dp[v] = best;  // viz: junction
            if (v > 1) below[parent[v]] += dp[v];
        }
        return dp[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        long[] w = new long[n + 1], s = new long[n + 1], g = new long[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        for (int i = 1; i <= n; i++) s[i] = in.nextLong();
        for (int i = 1; i <= n; i++) g[i] = in.nextLong();
        System.out.println(desiltCost(n, parent, w, s, g));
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
