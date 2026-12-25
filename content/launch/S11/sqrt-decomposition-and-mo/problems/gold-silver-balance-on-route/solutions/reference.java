import java.io.*;
import java.util.*;

public class Main {
    static final int M = 65536;

    static int[] year, step, state;
    static int good;

    static void toggle(int x) {
        int y = year[x], old = state[y], now = old + step[x];
        step[x] = -step[x];
        state[y] = now;
        if (old > 0 && old < M) good--;
        if (now > 0 && now < M) good++;
    }

    // Room i has parent[i], years[i] and metal.charAt(i - 1); parent[0] = parent[1] = 0.
    static int[] balancedYears(int[] parent, int[] years, String metal, int[][] routes) {
        year = years;
        int n = year.length - 1, q = routes.length;
        int[] child = new int[n + 1], next = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            next[i] = child[parent[i]];
            child[parent[i]] = i;
        }
        int[] first = new int[n + 1], last = new int[n + 1], tour = new int[2 * n], order = new int[n], todo = new int[2 * n + 1];
        int top = 0, len = 0, seen = 0;
        todo[top++] = 1;
        while (top > 0) {
            int x = todo[--top];
            if (x < 0) {
                last[-x] = len;
                tour[len++] = -x;
                continue;
            }
            first[x] = len;
            tour[len++] = x;
            order[seen++] = x;
            todo[top++] = -x;
            for (int c = child[x]; c != 0; c = next[c]) todo[top++] = c;
        }
        int[] size = new int[n + 1], heavy = new int[n + 1], head = new int[n + 1], depth = new int[n + 1];
        Arrays.fill(size, 1);
        Arrays.fill(head, 1);
        for (int i = n - 1; i > 0; i--) {
            int x = order[i], p = parent[x];
            size[p] += size[x];
            if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
        }
        for (int i = 1; i < n; i++) {
            int x = order[i], p = parent[x];
            depth[x] = depth[p] + 1;
            head[x] = heavy[p] == x ? head[p] : x;
        }
        int width = 2 * n / ((int) Math.sqrt(q) + 1) + 1;
        int[][] asks = new int[q][];
        for (int i = 0; i < q; i++) {
            int u = routes[i][0], v = routes[i][1];
            int a = u, b = v;
            while (head[a] != head[b]) {
                if (depth[head[a]] < depth[head[b]]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                a = parent[head[a]];
            }
            int meet = depth[a] < depth[b] ? a : b;
            if (first[u] > first[v]) {
                int t = u;
                u = v;
                v = t;
            }
            if (meet == u) asks[i] = new int[] {first[u], first[v], 0, i};
            else asks[i] = new int[] {last[u], first[v], meet, i};
        }
        Arrays.sort(asks, (x, y) -> {
            int bx = x[0] / width, by = y[0] / width;
            if (bx != by) return bx - by;
            return bx % 2 == 1 ? y[1] - x[1] : x[1] - y[1];
        });
        step = new int[n + 1];
        state = new int[n + 1];
        for (int i = 1; i <= n; i++) step[i] = (metal.charAt(i - 1) == 'G' ? M : -M) + 1;
        int[] out = new int[q];
        int left = 0, right = -1;
        for (int[] s : asks) {
            while (left > s[0]) toggle(tour[--left]);
            while (right < s[1]) toggle(tour[++right]);
            while (left < s[0]) toggle(tour[left++]);
            while (right > s[1]) toggle(tour[right--]);
            if (s[2] != 0) toggle(s[2]);
            out[s[3]] = good;  // viz: ask
            if (s[2] != 0) toggle(s[2]);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] years = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) years[i] = in.nextInt();
        String metal = in.next();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] routes = new int[q][];
        for (int i = 0; i < q; i++) routes[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder sb = new StringBuilder();
        for (int v : balancedYears(parent, years, metal, routes)) sb.append(v).append('\n');
        System.out.print(sb);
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
