import java.io.*;
import java.util.*;

public class Main {
    static int[] beatKinds(int n, int m, int q, int[] u, int[] v, int[] s, int[] t) {
        int[] head = new int[n + 1];
        int[] nxt = new int[2 * m + 1];
        int[] to = new int[2 * m + 1];
        for (int i = 0; i <= n; i++) head[i] = -1;
        for (int i = 0; i < m; i++) {
            int a = u[i];
            int b = v[i];
            to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
            to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
        }
        int[] tin = new int[n + 1];
        int[] low = new int[n + 1];
        int[] par = new int[n + 1];
        int[] pe = new int[n + 1];
        int[] it = new int[n + 1];
        int[] stk = new int[n + 1];
        int[] order = new int[n + 1];
        int seen = 1;
        int top = 1;
        order[0] = 1; stk[0] = 1; tin[1] = 1; low[1] = 1; pe[1] = -1; par[1] = 1; it[1] = head[1];
        while (top > 0) {
            int x = stk[top - 1];
            int e = it[x];
            if (e >= 0) {
                it[x] = nxt[e];
                int y = to[e];
                if (tin[y] == 0) {
                    par[y] = x; pe[y] = e >> 1; it[y] = head[y];
                    order[seen] = y; seen++;
                    tin[y] = seen; low[y] = seen;
                    stk[top] = y; top++;
                } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
            } else {
                top--;
                if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
            }
        }
        int[] dep = new int[n + 1];
        int[] blk = new int[n + 1];
        int[] bad = new int[n + 1];
        int[] odd = new int[n + 1];
        int[] size = new int[n + 1];
        int[] heavy = new int[n + 1];
        int[] head_of = new int[n + 1];
        for (int j = 1; j < seen; j++) {
            int x = order[j];
            dep[x] = dep[par[x]] + 1;
            blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
        }
        for (int i = 0; i < m; i++) {
            int x = u[i];
            int y = v[i];
            if ((dep[x] + dep[y]) % 2 == 0) bad[blk[tin[x] > tin[y] ? x : y]] = 1;
        }
        for (int j = 1; j < seen; j++) {
            int x = order[j];
            odd[x] = odd[par[x]] + bad[blk[x]];
        }
        for (int j = seen - 1; j > 0; j--) {
            int x = order[j];
            int p = par[x];
            size[x]++;
            size[p] += size[x];
            if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
        }
        for (int j = 0; j < seen; j++) {
            int x = order[j];
            head_of[x] = (j > 0 && heavy[par[x]] == x) ? head_of[par[x]] : x;
        }
        int[] out = new int[q];
        for (int i = 0; i < q; i++) {
            int x = s[i];
            int y = t[i];
            int marks = odd[x] + odd[y];
            int parity = (dep[x] + dep[y]) % 2;
            while (head_of[x] != head_of[y]) {
                if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
                else x = par[head_of[x]];
            }
            int meet = tin[x] < tin[y] ? x : y;
            out[i] = marks > 2 * odd[meet] ? 2 : parity; // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] u = new int[m], v = new int[m], s = new int[q], t = new int[q];
        for (int i = 0; i < m; i++) { u[i] = in.nextInt(); v[i] = in.nextInt(); }
        for (int i = 0; i < q; i++) { s[i] = in.nextInt(); t[i] = in.nextInt(); }
        StringBuilder text = new StringBuilder();
        for (int answer : beatKinds(n, m, q, u, v, s, t)) text.append(answer).append('\n');
        System.out.print(text);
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
