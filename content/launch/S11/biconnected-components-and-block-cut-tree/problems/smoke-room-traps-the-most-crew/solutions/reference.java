import java.io.*;
import java.util.*;

public class Main {
    static long[] worstSmoke(int n, int m, int k, int[] people, int[] doors, int[] u, int[] v) {
        int M = m + k;
        int[] U = new int[M + 1];
        int[] V = new int[M + 1];
        for (int i = 0; i < m; i++) { U[i] = u[i]; V[i] = v[i]; }
        for (int i = 0; i < k; i++) { U[m + i] = 0; V[m + i] = doors[i]; }
        int[] head = new int[n + 1];
        int[] nxt = new int[2 * M + 1];
        int[] to = new int[2 * M + 1];
        for (int i = 0; i <= n; i++) head[i] = -1;
        for (int i = 0; i < M; i++) {
            int a = U[i];
            int b = V[i];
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
        order[0] = 0; stk[0] = 0; tin[0] = 1; low[0] = 1; pe[0] = -1; par[0] = 0; it[0] = head[0];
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
        long[] sub = new long[n + 1];
        long[] cut = new long[n + 1];
        for (int j = seen - 1; j > 0; j--) {
            int x = order[j];
            int p = par[x];
            sub[x] += people[x];
            sub[p] += sub[x]; // viz: add
            if (p != 0 && low[x] >= tin[p]) cut[p] += sub[x];
        }
        int best = 1;
        for (int i = 2; i <= n; i++)
            if (cut[i] > cut[best]) best = i;
        return new long[] {best, cut[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] people = new int[n + 1], doors = new int[k], u = new int[m], v = new int[m];
        for (int i = 1; i <= n; i++) people[i] = in.nextInt();
        for (int i = 0; i < k; i++) doors[i] = in.nextInt();
        for (int i = 0; i < m; i++) { u[i] = in.nextInt(); v[i] = in.nextInt(); }
        long[] answer = worstSmoke(n, m, k, people, doors, u, v);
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
