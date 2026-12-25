import java.io.*;
import java.util.*;

public class Main {
    static long bestShoot(int n, int m, int[] value, int[] u, int[] v) {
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
        int[] blk = new int[n + 1];
        long[] sum = new long[n + 1];
        long[] one = new long[n + 1];
        long[] two = new long[n + 1];
        long[] down = new long[n + 1];
        for (int j = 1; j < seen; j++) {
            int x = order[j];
            blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
        }
        long best = value[1];
        for (int j = seen - 1; j > 0; j--) {
            int x = order[j];
            int h = blk[x];
            long go = down[x] > 0 ? down[x] - value[x] : 0;
            sum[h] += value[x];
            if (go > one[h]) { two[h] = one[h]; one[h] = go; }
            else if (go > two[h]) two[h] = go;
            if (h == x) {
                int p = par[x];
                long whole = sum[h] + value[p];
                long reach = whole + one[h]; // viz: close
                if (reach + two[h] > best) best = reach + two[h];
                if (down[p] > 0 && down[p] + reach - value[p] > best) best = down[p] + reach - value[p];
                if (reach > down[p]) down[p] = reach;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] value = new int[n + 1], u = new int[m], v = new int[m];
        for (int i = 1; i <= n; i++) value[i] = in.nextInt();
        for (int i = 0; i < m; i++) { u[i] = in.nextInt(); v[i] = in.nextInt(); }
        System.out.println(bestShoot(n, m, value, u, v));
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
