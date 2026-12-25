import java.io.*;
import java.util.*;

public class Main {
    // lane i goes from u[i] to v[i] and turns the spool by t[i]. Return the number of risky stalls.
    static int countStalls(int n, long k, int[] u, int[] v, long[] t) {
        int m = u.length;
        int[] out = new int[n + 1], back = new int[n + 1], nextOut = new int[m], nextBack = new int[m];
        Arrays.fill(out, -1);
        Arrays.fill(back, -1);
        for (int i = 0; i < m; i++) {
            nextOut[i] = out[u[i]];
            out[u[i]] = i;
            nextBack[i] = back[v[i]];
            back[v[i]] = i;
        }
        int[] order = new int[n], stk = new int[n + 1], at = out.clone(), comp = new int[n + 1], size = new int[n + 1];
        boolean[] seen = new boolean[n + 1], bad = new boolean[n + 1];
        int top = 0, done = 0;
        for (int s = 1; s <= n; s++) {
            if (seen[s]) continue;
            seen[s] = true;
            stk[top++] = s;
            while (top > 0) {
                int x = stk[top - 1];
                if (at[x] >= 0) {
                    int y = v[at[x]];
                    at[x] = nextOut[at[x]];
                    if (!seen[y]) { seen[y] = true; stk[top++] = y; }
                } else {
                    top--;
                    order[done++] = x;
                }
            }
        }
        long[] mark = new long[n + 1];
        int groups = 0;
        for (int j = n - 1; j >= 0; j--) {
            int s = order[j];
            if (comp[s] != 0) continue;
            comp[s] = ++groups;
            stk[top++] = s;
            while (top > 0) {
                int x = stk[--top];
                size[groups]++;  // viz: take
                for (int e = back[x]; e >= 0; e = nextBack[e]) {
                    int y = u[e];
                    if (comp[y] == 0) {
                        comp[y] = groups;
                        mark[y] = (mark[x] - t[e] + k) % k;
                        stk[top++] = y;
                    }
                }
            }
        }
        for (int i = 0; i < m; i++)
            if (comp[u[i]] == comp[v[i]] && (mark[u[i]] + t[i]) % k != mark[v[i]])
                bad[comp[u[i]]] = true;  // viz: clash
        int total = 0;
        for (int g = 1; g <= groups; g++)
            if (bad[g]) total += size[g];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[] u = new int[m], v = new int[m];
        long[] t = new long[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            t[i] = in.nextLong();
        }
        System.out.println(countStalls(n, k, u, v, t));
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
