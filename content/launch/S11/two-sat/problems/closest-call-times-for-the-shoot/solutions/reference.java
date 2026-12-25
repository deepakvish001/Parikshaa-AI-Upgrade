import java.io.*;
import java.util.*;

public class Main {
    // Component number of every node; a component is numbered after all the ones it reaches.
    static int[] components(int nodes, int m, int[] tail, int[] head) {
        int[] start = new int[nodes + 1], to = new int[m], edge = new int[nodes];
        for (int e = 0; e < m; e++) start[tail[e] + 1]++;
        for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
        for (int u = 0; u < nodes; u++) edge[u] = start[u];
        for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
        for (int u = 0; u < nodes; u++) edge[u] = start[u];
        int[] seen = new int[nodes], low = new int[nodes], comp = new int[nodes], held = new int[nodes], work = new int[nodes];
        Arrays.fill(comp, -1);
        int timer = 0, parts = 0, kept = 0;
        for (int root = 0; root < nodes; root++) {
            if (seen[root] != 0) continue;
            int depth = 0;
            work[depth++] = root;
            while (depth > 0) {
                int u = work[depth - 1];
                if (seen[u] == 0) {
                    seen[u] = low[u] = ++timer;
                    held[kept++] = u;
                }
                if (edge[u] < start[u + 1]) {
                    int v = to[edge[u]++];
                    if (seen[v] == 0) work[depth++] = v;
                    else if (comp[v] < 0) low[u] = Math.min(low[u], seen[v]);
                    continue;
                }
                depth--;
                if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[u]);
                if (low[u] == seen[u]) {
                    int w;
                    do {
                        w = held[--kept];
                        comp[w] = parts;
                    } while (w != u);
                    parts++;
                }
            }
        }
        return comp;
    }

    // times[i] = {x, y} of actor i + 1; bans holds {a, p, b, q}. Return the smallest spread, or -1.
    static int closestCallTimes(int n, int[][] times, int[][] bans) {
        int[][] points = new int[2 * n][];
        for (int i = 0; i < n; i++)
            for (int p = 0; p < 2; p++) points[2 * i + p] = new int[] {times[i][p], 2 * i + p};
        Arrays.sort(points, (s, t) -> s[0] != t[0] ? Integer.compare(s[0], t[0]) : Integer.compare(s[1], t[1]));
        int fixed = 2 * bans.length;
        int[] tail = new int[fixed + 2 * n], head = new int[fixed + 2 * n];
        int e = 0;
        for (int[] r : bans) {
            int first = 2 * r[0] + r[1] - 3, second = 2 * r[2] + r[3] - 3;
            tail[e] = first;
            head[e++] = second ^ 1;
            tail[e] = second;
            head[e++] = first ^ 1;
        }
        int[] inside = new int[2 * n], openCount = new int[n];
        int present = 0, best = -1, left = 0;
        for (int[] point : points) {
            int value = point[0], v = point[1];
            inside[v] = 1;
            if (++openCount[v / 2] == 1) present++;
            while (present == n && satisfiable(n, inside, fixed, tail, head)) {  // viz: grow
                int start = points[left][0], u = points[left][1];
                if (best < 0 || value - start < best) best = value - start;  // viz: keep
                left++;
                inside[u] = 0;
                if (--openCount[u / 2] == 0) present--;
            }
        }
        return best;
    }

    static boolean satisfiable(int n, int[] inside, int fixed, int[] tail, int[] head) {
        int m = fixed;
        for (int v = 0; v < 2 * n; v++)
            if (inside[v] == 0) {
                tail[m] = v;
                head[m++] = v ^ 1;
            }
        int[] comp = components(2 * n, m, tail, head);
        for (int i = 0; i < n; i++)
            if (comp[2 * i] == comp[2 * i + 1]) return false;
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] times = new int[n][2];
        for (int[] t : times)
            for (int j = 0; j < 2; j++) t[j] = in.nextInt();
        int[][] bans = new int[m][4];
        for (int[] r : bans)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        System.out.println(closestCallTimes(n, times, bans));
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
