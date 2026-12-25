import java.io.*;
import java.util.*;

public class Main {
    // lane i joins a[i] and b[i]. Return a string of n letters from L, R, B.
    static String shoulders(int n, int m, int[] a, int[] b) {
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < 2 * m; i++) {
            int u = i < m ? a[i] : b[i - m];
            to[i] = i < m ? b[i] : a[i - m];
            next[i] = head[u];
            head[u] = i;
        }
        int[] num = new int[n + 1], low = new int[n + 1], odd = new int[n + 1], par = new int[n + 1];
        int[] st = new int[n + 1], ex = new int[m + 1], ey = new int[m + 1];
        int[] inside = new int[n], from = new int[n + 1], tops = new int[n];
        boolean[] bad = new boolean[n];
        int size = 1, edges = 0, blocks = 0, filled = 0, clk = 1;
        st[0] = 1;
        num[1] = low[1] = 1;
        while (size > 0) {
            int u = st[size - 1];
            if (head[u] >= 0) {
                int v = to[head[u]];
                head[u] = next[head[u]];
                if (num[v] == 0) {
                    num[v] = low[v] = ++clk;
                    par[v] = u;
                    odd[v] = odd[u] ^ 1;
                    ex[edges] = u;
                    ey[edges++] = v;
                    st[size++] = v;
                } else if (v != par[u] && num[v] < num[u]) {
                    ex[edges] = u;
                    ey[edges++] = v;
                    low[u] = Math.min(low[u], num[v]);
                }
                continue;
            }
            size--;
            int p = par[u];
            if (p == 0) continue;
            low[p] = Math.min(low[p], low[u]);
            if (low[u] >= num[p]) {
                tops[blocks] = p;
                while (true) {
                    int x = ex[--edges], y = ey[edges];
                    if (odd[x] == odd[y]) bad[blocks] = true;
                    if (par[y] == x) inside[filled++] = y;
                    if (x == p && y == u) break;
                }
                from[++blocks] = filled;
            }
        }
        boolean[] open = new boolean[n + 1];
        for (int i = blocks - 1; i >= 0; i--)
            for (int j = from[i]; j < from[i + 1]; j++) open[inside[j]] = open[tops[i]] || bad[i];  // viz: pass
        StringBuilder result = new StringBuilder();
        for (int x = 1; x <= n; x++) result.append(open[x] ? 'B' : (odd[x] == 1 ? 'R' : 'L'));
        return result.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(shoulders(n, m, a, b));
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
