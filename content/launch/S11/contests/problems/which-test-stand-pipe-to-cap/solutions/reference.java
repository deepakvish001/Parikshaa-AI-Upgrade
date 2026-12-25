import java.io.*;
import java.util.*;

public class Main {
    // pipes[i] = {u, v}. Return the numbers of the pipes that can be capped, in increasing order.
    static int[] cappablePipes(int n, int[][] pipes) {
        int m = pipes.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m], deg = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < 2 * m; i++) {
            int a = pipes[i / 2][i % 2], b = pipes[i / 2][1 - i % 2];
            to[i] = b;
            next[i] = head[a];
            head[a] = i;
            deg[a]++;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], part = new int[n + 1], size = new int[n + 1];
        int[] stack = new int[n + 1], via = new int[n + 1];
        boolean[] bridge = new boolean[m];
        int timer = 0, parts = 0;
        for (int root = 1; root <= n; root++) {
            if (tin[root] != 0 || deg[root] == 0) continue;
            parts++;
            long total = 0;
            tin[root] = low[root] = ++timer;
            int top = 0;
            stack[0] = root;
            via[root] = -1;
            while (top >= 0) {
                int x = stack[top];
                int a = head[x];
                if (a >= 0) {
                    head[x] = next[a];
                    int y = to[a], e = a / 2;
                    if (e == via[x]) continue;
                    if (tin[y] != 0) low[x] = Math.min(low[x], tin[y]);
                    else {
                        tin[y] = low[y] = ++timer;
                        via[y] = e;
                        stack[++top] = y;
                    }
                } else {
                    top--;
                    part[x] = parts;
                    total += deg[x];
                    if (top >= 0) {
                        int p = stack[top];
                        low[p] = Math.min(low[p], low[x]);
                        bridge[via[x]] = low[x] > tin[p];
                    }
                }
            }
            size[parts] = (int) (total / 2);
        }
        int odd = 0;
        for (int x = 1; x <= n; x++) odd += deg[x] % 2;
        int[] good = new int[m];
        int k = 0;
        for (int i = 0; i < m; i++) {
            int u = pipes[i][0], v = pipes[i][1];
            int left = odd;
            if (u != v) left += (deg[u] % 2 == 1 ? -1 : 1) + (deg[v] % 2 == 1 ? -1 : 1);
            boolean joined;
            if (parts == 1) joined = !bridge[i] || deg[u] == 1 || deg[v] == 1;
            else joined = parts == 2 && size[part[u]] == 1;
            if (joined && left <= 2) {  // viz: judge
                good[k++] = i + 1;  // viz: keep
            }
        }
        return Arrays.copyOf(good, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] pipes = new int[m][2];
        for (int[] p : pipes) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        int[] good = cappablePipes(n, pipes);
        StringBuilder out = new StringBuilder().append(good.length).append('\n');
        for (int i = 0; i < good.length; i++) out.append(good[i]).append(i + 1 < good.length ? ' ' : '\n');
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
