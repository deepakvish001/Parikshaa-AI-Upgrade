import java.io.*;
import java.util.*;

public class Main {
    // Return {most lost flight paths, junction}. Taxiway i joins a[i] and b[i].
    static long[] worstJunction(int n, int[] gates, int[] runways, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < 2 * m; i++) {
            int u = i % 2 == 0 ? a[i / 2] : b[i / 2];
            to[i] = i % 2 == 0 ? b[i / 2] : a[i / 2];
            next[i] = head[u];
            head[u] = i;
        }
        long[] g = new long[n + 1], r = new long[n + 1], apartG = new long[n + 1], apartR = new long[n + 1], apart = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            g[i] = gates[i - 1];
            r[i] = runways[i - 1];
        }
        int[] disc = new int[n + 1], low = new int[n + 1], par = new int[n + 1], st = new int[n], part = new int[n];
        long[] best = {0, 1};
        int clock = 0;
        for (int root = 1; root <= n; root++) {
            if (disc[root] != 0) continue;
            disc[root] = low[root] = ++clock;
            int top = 1, size = 1;
            st[0] = part[0] = root;
            while (top > 0) {
                int u = st[top - 1], e = head[u];
                if (e >= 0) {
                    head[u] = next[e];
                    int v = to[e];
                    if (disc[v] == 0) {
                        disc[v] = low[v] = ++clock;
                        par[v] = u;
                        st[top++] = v;
                        part[size++] = v;
                    } else low[u] = Math.min(low[u], disc[v]);
                    continue;
                }
                top--;
                int p = par[u];
                if (p == 0) continue;
                g[p] += g[u];
                r[p] += r[u];
                low[p] = Math.min(low[p], low[u]);
                if (low[u] >= disc[p]) {
                    apartG[p] += g[u];
                    apartR[p] += r[u];
                    apart[p] += g[u] * r[u];  // viz: piece
                }
            }
            for (int i = 0; i < size; i++) {
                int x = part[i];
                long restG = g[root] - apartG[x] - gates[x - 1];
                long restR = r[root] - apartR[x] - runways[x - 1];
                long lost = g[root] * r[root] - apart[x] - restG * restR;
                if (lost > best[0] || (lost == best[0] && x < best[1])) best = new long[] {lost, x};
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] gates = new int[n], runways = new int[n], a = new int[m], b = new int[m];
        for (int i = 0; i < n; i++) gates[i] = in.nextInt();
        for (int i = 0; i < n; i++) runways[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] res = worstJunction(n, gates, runways, a, b);
        System.out.println(res[0] + " " + res[1]);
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
