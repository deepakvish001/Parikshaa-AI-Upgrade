import java.io.*;
import java.util.*;

public class Main {
    // Component id of every module, using only the first k links (no recursion).
    static int[] groups(int n, int k, int[] u, int[] v) {
        int[] head = new int[n + 1], nxt = new int[k], order = new int[n + 1], low = new int[n + 1];
        int[] comp = new int[n + 1], edge = new int[n + 1], path = new int[n + 1], stk = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < k; i++) {
            nxt[i] = head[u[i]];
            head[u[i]] = i;
        }
        int timer = 0, found = 0, depth = 0, size = 0;
        for (int root = 1; root <= n; root++) {
            if (order[root] != 0) continue;
            order[root] = low[root] = ++timer;
            edge[root] = head[root];
            path[depth++] = root;
            stk[size++] = root;
            while (depth > 0) {
                int x = path[depth - 1];
                if (edge[x] >= 0) {
                    int y = v[edge[x]];
                    edge[x] = nxt[edge[x]];
                    if (order[y] == 0) {
                        order[y] = low[y] = ++timer;
                        edge[y] = head[y];
                        path[depth++] = y;
                        stk[size++] = y;
                    } else if (comp[y] == 0 && order[y] < low[x]) {
                        low[x] = order[y];
                    }
                    continue;
                }
                depth--;
                if (depth > 0 && low[x] < low[path[depth - 1]]) low[path[depth - 1]] = low[x];
                if (low[x] == order[x]) {
                    found++;
                    int y;
                    do {
                        y = stk[--size];
                        comp[y] = found;
                    } while (y != x);
                }
            }
        }
        return comp;
    }

    // Commit i (0-based here) adds u[i] -> v[i] of type t[i]. Return the 1-based commit, or 0.
    static int firstBreak(int n, int m, int[] u, int[] v, int[] t) {
        int low = 1, high = m + 1;  // viz: begin
        while (low < high) {
            int mid = (low + high) / 2;
            int[] comp = groups(n, mid, u, v);
            boolean bad = false;
            for (int i = 0; i < mid; i++)
                if (t[i] == 1 && comp[u[i]] == comp[v[i]]) bad = true;
            if (bad) high = mid;  // viz: test
            else low = mid + 1;
        }
        return low <= m ? low : 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] u = new int[m], v = new int[m], t = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        System.out.println(firstBreak(n, m, u, v, t));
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
