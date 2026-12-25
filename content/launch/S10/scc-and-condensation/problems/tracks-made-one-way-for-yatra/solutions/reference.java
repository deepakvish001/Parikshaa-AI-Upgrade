import java.io.*;
import java.util.*;

public class Main {
    // strong components of the arcs; arc i goes from[i] -> to[i] on track id[i]
    static int parts(int n, int arcs, int[] from, int[] to, int[] id, boolean skipSame, int[] comp) {
        int[] head = new int[n + 1], next = new int[arcs];
        Arrays.fill(head, -1);
        for (int i = 0; i < arcs; i++) {
            next[i] = head[from[i]];
            head[from[i]] = i;
        }
        int[] index = new int[n + 1], low = new int[n + 1], via = new int[n + 1], todo = new int[n + 1], stack = new int[n + 1];
        Arrays.fill(via, -1);
        int timer = 0, total = 0, size = 0;
        for (int start = 1; start <= n; start++) {
            if (index[start] != 0) continue;
            int depth = 0;
            todo[depth++] = start;
            while (depth > 0) {
                int u = todo[depth - 1];
                if (index[u] == 0) {
                    index[u] = low[u] = ++timer;
                    stack[size++] = u;
                }
                if (head[u] >= 0) {
                    int i = head[u];
                    head[u] = next[i];
                    int v = to[i], e = id[i];
                    if (skipSame && e == via[u]) continue;
                    if (index[v] == 0) {
                        via[v] = e;
                        todo[depth++] = v;
                    } else if (comp[v] == 0) {
                        low[u] = Math.min(low[u], index[v]);
                    }
                    continue;
                }
                depth--;
                if (low[u] == index[u]) {
                    total++;
                    int x;
                    do {
                        x = stack[--size];
                        comp[x] = total;  // viz: close
                    } while (x != u);
                }
                if (depth > 0) low[todo[depth - 1]] = Math.min(low[todo[depth - 1]], low[u]);
            }
        }
        return total;
    }

    // tracks[i] = {u, v, t}: t = 1 is one-way u to v, t = 2 is two-way. Return {circles, largest}.
    static int[] yatraPlan(int n, int[][] tracks) {
        int m = tracks.length;
        int[] from = new int[2 * m], to = new int[2 * m], id = new int[2 * m];
        int arcs = 0;
        for (int e = 0; e < m; e++) {
            int u = tracks[e][0], v = tracks[e][1];
            from[arcs] = u;
            to[arcs] = v;
            id[arcs++] = e;
            if (tracks[e][2] == 2) {
                from[arcs] = v;
                to[arcs] = u;
                id[arcs++] = e;
            }
        }
        int[] strong = new int[n + 1], circle = new int[n + 1];
        parts(n, arcs, from, to, id, false, strong);
        arcs = 0;
        for (int e = 0; e < m; e++) {
            int u = tracks[e][0], v = tracks[e][1];
            if (strong[u] != strong[v]) continue;
            from[arcs] = u;
            to[arcs] = v;
            id[arcs++] = e;
            from[arcs] = v;
            to[arcs] = u;
            id[arcs++] = e;
        }
        int total = parts(n, arcs, from, to, id, true, circle);
        int[] size = new int[total + 1];
        int largest = 0;
        for (int x = 1; x <= n; x++) largest = Math.max(largest, ++size[circle[x]]);
        return new int[] {total, largest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] tracks = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) tracks[i][j] = in.nextInt();
        int[] a = yatraPlan(n, tracks);
        System.out.println(a[0] + " " + a[1]);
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
