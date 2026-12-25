import java.io.*;
import java.util.*;

public class Main {
    // Return {worst number of stranded planes, junction of the new runway}. Taxiway i joins a[i] and b[i].
    static long[] spareRunway(int n, long[] plane, int[] a, int[] b, int[] runways) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < 2 * m; i++) {
            int u = i % 2 == 0 ? a[i / 2] : b[i / 2];
            to[i] = i % 2 == 0 ? b[i / 2] : a[i / 2];
            next[i] = head[u];
            head[u] = i;
        }
        long[] total = new long[n + 1], value = new long[n + 1], deep = new long[n + 1];
        long[] one = new long[n + 1], two = new long[n + 1], out = new long[n + 1];
        int[] have = new int[n + 1], disc = new int[n + 1], low = new int[n + 1], par = new int[n + 1];
        int[] via = new int[n + 1], order = new int[n], st = new int[n];
        for (int i = 1; i <= n; i++) total[i] = plane[i - 1];
        for (int x : runways) have[x] = 1;
        int root = runways[0], seen = 1, top = 1;
        order[0] = root;
        st[0] = root;
        disc[root] = low[root] = 1;
        via[root] = -5;
        while (top > 0) {
            int u = st[top - 1], i = head[u];
            if (i >= 0) {
                head[u] = next[i];
                if (i / 2 == via[u]) continue;
                int v = to[i];
                if (disc[v] == 0) {
                    order[seen++] = v;
                    disc[v] = low[v] = seen;
                    par[v] = u;
                    via[v] = i / 2;
                    st[top++] = v;
                } else low[u] = Math.min(low[u], disc[v]);
            } else {
                top--;
                if (par[u] > 0) low[par[u]] = Math.min(low[par[u]], low[u]);
            }
        }
        for (int i = n - 1; i >= 1; i--) {
            int u = order[i], p = par[u];
            total[p] += total[u];
            have[p] += have[u];
            if (low[u] > disc[p] && have[u] == 0) value[u] = total[u];
            deep[u] = Math.max(value[u], one[u]);  // viz: up
            if (deep[u] > one[p]) {
                two[p] = one[p];
                one[p] = deep[u];
            } else if (deep[u] > two[p]) two[p] = deep[u];
        }
        for (int i = 1; i < n; i++) {
            int u = order[i], p = par[u];
            out[u] = Math.max(out[p], deep[u] == one[p] ? two[p] : one[p]);
        }
        long[] best = {Long.MAX_VALUE, 0};
        for (int u = 1; u <= n; u++) {
            long w = Math.max(out[u], one[u]);
            if (w < best[0]) best = new long[] {w, u};
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), r = in.nextInt();
        long[] plane = new long[n];
        for (int i = 0; i < n; i++) plane[i] = in.nextLong();
        int[] runways = new int[r];
        for (int i = 0; i < r; i++) runways[i] = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] res = spareRunway(n, plane, a, b, runways);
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
