import java.io.*;
import java.util.*;

public class Main {
    // Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
    static int makeGroups(int n, int m, int[] from, int[] to, int[] comp) {
        int[] head = new int[n + 1], next = new int[m], seen = new int[n + 1], low = new int[n + 1];
        int[] work = new int[n + 1], held = new int[n + 1];
        Arrays.fill(head, -1);
        Arrays.fill(comp, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[from[i]];
            head[from[i]] = i;
        }
        int timer = 0, total = 0, depth = 0, size = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start] != 0) continue;
            seen[start] = low[start] = ++timer;
            held[size++] = start;
            work[depth++] = start;
            while (depth > 0) {
                int u = work[depth - 1];
                if (head[u] >= 0) {
                    int v = to[head[u]];
                    head[u] = next[head[u]];
                    if (seen[v] == 0) {
                        seen[v] = low[v] = ++timer;
                        held[size++] = v;
                        work[depth++] = v;
                    } else if (comp[v] < 0 && seen[v] < low[u]) {
                        low[u] = seen[v];
                    }
                } else {
                    depth--;
                    if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
                    if (low[u] == seen[u]) {
                        int x;
                        do {
                            x = held[--size];
                            comp[x] = total;
                        } while (x != u);
                        total++;
                    }
                }
            }
        }
        return total;
    }
    // Path i goes from from[i] to to[i]. Return {best score, villages on every best walk}.
    static int[] bestWalk(int n, int[] from, int[] to) {
        int m = from.length;
        int[] comp = new int[n + 1];
        int total = makeGroups(n, m, from, to, comp);
        int[] size = new int[total], head = new int[total], next = new int[m];
        Arrays.fill(head, -1);
        for (int x = 1; x <= n; x++) size[comp[x]]++;
        for (int i = 0; i < m; i++) {
            int c = comp[from[i]];
            next[i] = head[c];
            head[c] = i;
        }
        int[] down = new int[total], above = new int[total], up = new int[total];
        for (int c = 0; c < total; c++) {
            int below = 0;
            for (int e = head[c]; e >= 0; e = next[e])
                if (comp[to[e]] != c) below = Math.max(below, down[comp[to[e]]]);
            down[c] = size[c] + below;  // viz: group
        }
        int best = 0;
        for (int c = total - 1; c >= 0; c--) {
            up[c] = size[c] + above[c];
            best = Math.max(best, down[c]);
            for (int e = head[c]; e >= 0; e = next[e]) {
                int d = comp[to[e]];
                if (d != c) above[d] = Math.max(above[d], up[c]);
            }
        }
        int[] cover = new int[best + 1], crowded = new int[best + 1];
        for (int c = 0; c < total; c++)
            if (up[c] + down[c] - size[c] == best) {
                cover[up[c] - size[c]]++;
                cover[up[c]]--;
            }
        int on = 0;
        for (int i = 0; i < best; i++) {
            on += cover[i];
            crowded[i + 1] = crowded[i] + (on > 1 ? 1 : 0);
        }
        int forced = 0;
        for (int c = 0; c < total; c++)
            if (up[c] + down[c] - size[c] == best && crowded[up[c]] == crowded[up[c] - size[c]]) forced += size[c];
        return new int[] {best, forced};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] from = new int[m], to = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        int[] answer = bestWalk(n, from, to);
        System.out.println(answer[0] + " " + answer[1]);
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
