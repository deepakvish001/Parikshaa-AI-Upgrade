import java.io.*;
import java.util.*;

public class Main {
    static class Flow {
        int[] first, next, to;
        long[] cap;
        int used = 0;

        Flow(int n, int edges) {
            first = new int[n];
            Arrays.fill(first, -1);
            next = new int[2 * edges];
            to = new int[2 * edges];
            cap = new long[2 * edges];
        }

        void half(int u, int v, long c) {
            to[used] = v;
            cap[used] = c;
            next[used] = first[u];
            first[u] = used++;
        }

        void add(int u, int v, long c, long back) {
            half(u, v, c);
            half(v, u, back);
        }

        long run(int s, int t) {
            int n = first.length;
            int[] level = new int[n], line = new int[n], path = new int[n];
            long total = 0;
            while (true) {
                Arrays.fill(level, -1);
                level[s] = 0;
                line[0] = s;
                int tail = 1;
                for (int i = 0; i < tail && level[t] < 0; i++) {
                    int u = line[i];
                    for (int e = first[u]; e != -1; e = next[e]) {
                        if (cap[e] > 0 && level[to[e]] < 0) {
                            level[to[e]] = level[u] + 1;
                            line[tail++] = to[e];
                        }
                    }
                }
                if (level[t] < 0) return total;
                int[] at = first.clone();
                int len = 0, u = s;
                while (true) {
                    if (u == t) {
                        long push = Long.MAX_VALUE;
                        for (int i = 0; i < len; i++) push = Math.min(push, cap[path[i]]);
                        total += push;
                        int cut = 0;
                        for (int i = len - 1; i >= 0; i--) {
                            cap[path[i]] -= push;
                            cap[path[i] ^ 1] += push;
                            if (cap[path[i]] == 0) cut = i;
                        }
                        u = to[path[cut] ^ 1];
                        len = cut;
                        continue;
                    }
                    int e = at[u];
                    while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = next[e];
                    at[u] = e;
                    if (e != -1) {
                        path[len++] = e;
                        u = to[e];
                    } else if (len == 0) {
                        break;
                    } else {
                        level[u] = -1;
                        u = to[path[--len] ^ 1];
                    }
                }
            }
        }
    }

    // lines[i] holds the stops 0..n-1 of line i in riding order, w[i] the cost of its sections. Return the q counts.
    static long[] countCheapPairs(int n, int[] w, int[][] lines, long[] budgets) {
        int sections = 0;
        for (int[] stops : lines) sections += stops.length;
        Flow flow = new Flow(n, sections);
        for (int i = 0; i < lines.length; i++) {
            int[] stops = lines[i];
            for (int j = 0; j < stops.length; j++) flow.add(stops[j], stops[(j + 1) % stops.length], w[i], 0);
        }
        long[] fresh = flow.cap;
        int[] boss = new int[n];
        long[] price = new long[n];
        for (int a = 1; a < n; a++) {
            flow.cap = fresh.clone();
            price[a] = flow.run(a, boss[a]);  // viz: cut
            boolean[] side = new boolean[n];
            side[a] = true;
            int[] todo = new int[n];
            int left = 1;
            todo[0] = a;
            while (left > 0) {
                int u = todo[--left];
                for (int e = flow.first[u]; e != -1; e = flow.next[e]) {
                    if (flow.cap[e] > 0 && !side[flow.to[e]]) {
                        side[flow.to[e]] = true;
                        todo[left++] = flow.to[e];
                    }
                }
            }
            for (int b = a + 1; b < n; b++) if (side[b] && boss[b] == boss[a]) boss[b] = a;
        }
        // join the tree edges from the dearest to the cheapest
        Integer[] order = new Integer[n - 1];
        for (int i = 1; i < n; i++) order[i - 1] = i;
        Arrays.sort(order, (x, y) -> Long.compare(price[y], price[x]));
        int[] group = new int[n];
        long[] size = new long[n];
        for (int i = 0; i < n; i++) {
            group[i] = i;
            size[i] = 1;
        }
        long[] prices = new long[n - 1], upto = new long[n];
        for (int i = 0; i < n - 1; i++) {
            int x = order[i], y = boss[order[i]];
            while (group[x] != x) x = group[x];
            while (group[y] != y) y = group[y];
            if (size[x] < size[y]) {
                int t = x;
                x = y;
                y = t;
            }
            prices[n - 2 - i] = price[order[i]];
            upto[n - 1 - i] = 2 * size[x] * size[y];
            group[y] = x;
            size[x] += size[y];
        }
        for (int i = 1; i < n; i++) upto[i] += upto[i - 1];
        long[] answer = new long[budgets.length];
        for (int i = 0; i < budgets.length; i++) {
            int low = 0, high = n - 1;
            while (low < high) {
                int mid = (low + high) / 2;
                if (prices[mid] <= budgets[i]) low = mid + 1;
                else high = mid;
            }
            answer[i] = upto[low];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] w = new int[m];
        int[][] lines = new int[m][];
        for (int i = 0; i < m; i++) {
            w[i] = in.nextInt();
            lines[i] = new int[in.nextInt()];
            for (int j = 0; j < lines[i].length; j++) lines[i][j] = in.nextInt() - 1;
        }
        long[] budgets = new long[q];
        for (int i = 0; i < q; i++) budgets[i] = in.nextLong();
        long[] answer = countCheapPairs(n, w, lines, budgets);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) out.append(i > 0 ? " " : "").append(answer[i]);
        System.out.println(out);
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
