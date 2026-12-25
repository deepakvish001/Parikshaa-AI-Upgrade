import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to;
    static int edgeCount;
    static void edge(int u, int v) {
        to[edgeCount] = v;
        nxt[edgeCount] = head[u];
        head[u] = edgeCount++;
    }
    static boolean consistent(int size) {
        int[] seen = new int[size], low = new int[size], comp = new int[size], stack = new int[size], work = new int[size];
        int clock = 0, found = 0, top = 0, depth = 0;
        for (int root = 0; root < size; root++) {
            if (seen[root] != 0) continue;
            seen[root] = low[root] = ++clock;
            stack[top++] = root;
            work[depth++] = root;
            while (depth > 0) {
                int u = work[depth - 1];
                if (head[u] >= 0) {
                    int v = to[head[u]];
                    head[u] = nxt[head[u]];
                    if (seen[v] == 0) {
                        seen[v] = low[v] = ++clock;
                        stack[top++] = v;
                        work[depth++] = v;
                    } else if (comp[v] == 0) low[u] = Math.min(low[u], seen[v]);
                    continue;
                }
                depth--;
                if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[u]);
                if (low[u] == seen[u]) {
                    found++;
                    while (true) {
                        int v = stack[--top];
                        comp[v] = found;
                        if (v == u) break;
                    }
                }
            }
        }
        for (int x = 0; x < size; x += 2)
            if (comp[x] == comp[x + 1]) return false;
        return true;
    }
    static boolean possible(int n, int[] hours, int[][] users, int total, int limit) {
        int most = 2 * n + 2 * total;
        head = new int[most];
        Arrays.fill(head, -1);
        nxt = new int[2 * n + 6 * total];
        to = new int[2 * n + 6 * total];
        edgeCount = 0;
        int size = 2 * n;
        for (int lit = 0; lit < 2 * n; lit++)
            if (hours[lit] > limit) edge(lit, lit ^ 1);
        for (int[] lits : users) {
            if (lits.length < 2) continue;
            int before = lits[0];
            for (int i = 1; i < lits.length; i++) {
                int lit = lits[i], some = size;
                size += 2;
                edge(before, lit ^ 1);
                edge(lit, before ^ 1);
                edge(before, some);
                edge(some ^ 1, before ^ 1);
                edge(lit, some);
                edge(some ^ 1, lit ^ 1);
                before = some;
            }
        }
        return consistent(size);
    }
    // Recipe r takes hours[r] and needs tools[r]; recipes 2i and 2i+1 belong to blacksmith i. Return the hours, or -1.
    static int shortestDay(int n, int m, int[] hours, int[][] tools) {
        int[] count = new int[m + 1];
        int total = 0;
        for (int[] list : tools)
            for (int t : list) { count[t]++; total++; }
        int[][] users = new int[m + 1][];
        for (int t = 0; t <= m; t++) users[t] = new int[count[t]];
        int[] filled = new int[m + 1];
        for (int lit = 0; lit < 2 * n; lit++)
            for (int t : tools[lit]) users[t][filled[t]++] = lit;
        int[] values = hours.clone();
        Arrays.sort(values);
        int lo = 0, hi = values.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;  // viz: mid
            if (possible(n, hours, users, total, values[mid])) hi = mid;  // viz: yes
            else lo = mid + 1;  // viz: no
        }
        return lo < values.length ? values[lo] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] hours = new int[2 * n];
        int[][] tools = new int[2 * n][];
        for (int r = 0; r < 2 * n; r++) {
            hours[r] = in.nextInt();
            tools[r] = new int[in.nextInt()];
            for (int i = 0; i < tools[r].length; i++) tools[r][i] = in.nextInt();
        }
        System.out.println(shortestDay(n, m, hours, tools));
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
