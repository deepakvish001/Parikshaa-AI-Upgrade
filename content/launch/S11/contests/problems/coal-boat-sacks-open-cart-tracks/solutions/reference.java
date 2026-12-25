import java.io.*;
import java.util.*;

public class Main {
    static List<int[]>[] tree;
    static int[] top, size, joined, days;
    static long[] tag, base;
    static int used;

    static void cover(int node, int low, int high, int from, int to, int[] edge) {
        if (to <= low || high <= from) return;
        if (from <= low && high <= to) {
            tree[node].add(edge);
            return;
        }
        int mid = (low + high) / 2;
        cover(2 * node, low, mid, from, to, edge);
        cover(2 * node + 1, mid, high, from, to, edge);
    }

    static int root(int x) {
        while (top[x] != x) x = top[x];
        return x;
    }

    static void walk(int node, int low, int high) {
        int mark = used;
        for (int[] edge : tree[node]) {
            int x = root(edge[0]), y = root(edge[1]);
            if (x == y) continue;
            if (size[x] < size[y]) {
                int t = x;
                x = y;
                y = t;
            }
            top[y] = x;
            size[x] += size[y];
            base[y] = tag[x];
            joined[used++] = y;
        }
        if (high - low == 1) {
            tag[root(1)] += days[low];  // viz: day
        } else {
            int mid = (low + high) / 2;
            walk(2 * node, low, mid);
            walk(2 * node + 1, mid, high);
        }
        while (used > mark) {
            int child = joined[--used];
            int parent = top[child];
            tag[child] += tag[parent] - base[child];
            size[parent] -= size[child];
            top[child] = child;
        }
    }

    // day i changes the pair u[i], v[i] and brings c[i] sacks. Return the n totals.
    static long[] coalSacks(int n, int q, int[] u, int[] v, int[] c) {
        tree = new List[4 * q];
        for (int i = 0; i < 4 * q; i++) tree[i] = new ArrayList<>();
        top = new int[n + 1];
        size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            top[i] = i;
            size[i] = 1;
        }
        joined = new int[n + 1];
        used = 0;
        days = c;
        tag = new long[n + 1];
        base = new long[n + 1];
        HashMap<Long, Integer> since = new HashMap<>();
        for (int day = 0; day < q; day++) {
            int a = Math.min(u[day], v[day]), b = Math.max(u[day], v[day]);
            long key = (long) a * 100000 + b;
            Integer from = since.remove(key);
            if (from == null) since.put(key, day);
            else cover(1, 0, q, from, day, new int[] {a, b});
        }
        for (Map.Entry<Long, Integer> e : since.entrySet()) {
            int a = (int) (e.getKey() / 100000), b = (int) (e.getKey() % 100000);
            cover(1, 0, q, e.getValue(), q, new int[] {a, b});
        }
        walk(1, 0, q);
        return Arrays.copyOfRange(tag, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] u = new int[q], v = new int[q], c = new int[q];
        for (int i = 0; i < q; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long t : coalSacks(n, q, u, v, c)) out.append(t).append(' ');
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
