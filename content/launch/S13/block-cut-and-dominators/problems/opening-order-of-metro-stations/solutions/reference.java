import java.io.*;
import java.util.*;

public class Main {
    static int[] order, up, tin, low;

    // depth-first walk without recursion
    static void walk(int n, int[] a, int[] b, int root) {
        int m = a.length;
        int[] start = new int[n + 2];
        for (int i = 0; i < m; i++) {
            start[a[i]]++;
            start[b[i]]++;
        }
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        int[] near = new int[2 * m];
        for (int i = m - 1; i >= 0; i--) {
            near[--start[a[i]]] = b[i];
            near[--start[b[i]]] = a[i];
        }
        int[] pos = start.clone();
        int[] stack = new int[n + 1];
        order = new int[n];
        up = new int[n + 1];
        tin = new int[n + 1];
        int seen = 0, top = 0;
        order[seen++] = root;
        tin[root] = seen;
        stack[top++] = root;
        while (top > 0) {
            int v = stack[top - 1];
            if (pos[v] == start[v + 1]) {
                top--;
                continue;
            }
            int x = near[pos[v]++];
            if (tin[x] != 0) continue;
            order[seen++] = x;
            tin[x] = seen;
            up[x] = v;
            stack[top++] = x;
        }
        low = tin.clone();
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            for (int j = start[v]; j < start[v + 1]; j++) low[v] = Math.min(low[v], tin[near[j]]);
            if (up[v] != 0) low[up[v]] = Math.min(low[up[v]], low[v]);
        }
    }

    // track i joins a[i] and b[i]. Return the order, or an empty array if there is none.
    static int[] openingOrder(int n, int s, int t, int[] a, int[] b) {
        int m = a.length;
        int[] c = new int[m + 1], d = new int[m + 1];
        System.arraycopy(a, 0, c, 1, m);
        System.arraycopy(b, 0, d, 1, m);
        c[0] = s;  // one extra track, taken first
        d[0] = t;
        walk(n, c, d, s);
        int[] after = new int[n + 1], before = new int[n + 1];
        boolean[] early = new boolean[n + 1];
        after[0] = s;
        after[s] = t;
        before[t] = s;
        early[s] = true;
        for (int i = 2; i < n; i++) {
            int v = order[i], p = up[v];
            boolean goesBefore = early[order[low[v] - 1]];
            int left = goesBefore ? before[p] : p;
            int right = after[left];
            after[left] = v;
            before[v] = left;
            after[v] = right;
            before[right] = v;
            early[p] = !goesBefore;  // viz: put
        }
        int[] route = new int[n], day = new int[n + 1];
        int count = 0;
        for (int v = after[0]; v != 0; v = after[v]) {
            route[count++] = v;
            day[v] = count;
        }
        if (route[0] != s || route[n - 1] != t) return new int[0];
        boolean[] hasEarlier = new boolean[n + 1], hasLater = new boolean[n + 1];
        for (int i = 0; i < m; i++) {
            boolean forward = day[a[i]] < day[b[i]];
            hasLater[forward ? a[i] : b[i]] = true;
            hasEarlier[forward ? b[i] : a[i]] = true;
        }
        for (int v : route) if ((v != s && !hasEarlier[v]) || (v != t && !hasLater[v])) return new int[0];
        return route;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] route = openingOrder(n, s, t, a, b);
        StringBuilder text = new StringBuilder();
        for (int v : route) text.append(text.length() > 0 ? " " : "").append(v);
        System.out.println(route.length == 0 ? "-1" : text.toString());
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
