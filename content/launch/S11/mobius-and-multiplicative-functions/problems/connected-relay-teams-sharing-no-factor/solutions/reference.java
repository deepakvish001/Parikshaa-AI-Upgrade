import java.io.*;
import java.util.*;

public class Main {
    static long countTeams(int n, int[] codes, int[][] cables) {
        final long MOD = 1000000007L;
        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int e = 0;
        for (int[] c : cables)
            for (int k = 0; k < 2; k++) {
                to[e] = c[1 - k];
                nxt[e] = head[c[k]];
                head[c[k]] = e++;
            }
        int[] parent = new int[n + 1], order = new int[n], a = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < n; i++) {
            int u = order[i];
            for (int k = head[u]; k >= 0; k = nxt[k])
                if (to[k] != parent[u]) {
                    parent[to[k]] = u;
                    order[size++] = to[k];
                }
        }
        int top = 0;
        for (int i = 1; i <= n; i++) {
            a[i] = codes[i - 1];
            top = Math.max(top, a[i] + 1);
        }
        int[] mu = new int[top];
        int[][] divisors = new int[top][64];
        int[] len = new int[top];
        mu[1] = 1;
        for (int d = 1; d < top; d++) {
            for (int x = 2 * d; x < top; x += d) mu[x] -= mu[d];
            if (mu[d] != 0)
                for (int x = d; x < top; x += d) divisors[x][len[x]++] = d;
        }
        int[] start = new int[top + 1];
        for (int u = 1; u <= n; u++)
            for (int k = 0; k < len[a[u]]; k++) start[divisors[a[u]][k] + 1]++;
        for (int d = 1; d <= top; d++) start[d] += start[d - 1];
        int[] fill = start.clone();
        int[] stations = new int[start[top]];
        for (int u : order)
            for (int k = 0; k < len[a[u]]; k++) stations[fill[divisors[a[u]][k]]++] = u;
        long[] ways = new long[n + 1];
        long total = 0;
        for (int d = 1; d < top; d++) {
            for (int i = start[d]; i < start[d + 1]; i++) ways[stations[i]] = 1;
            long found = 0;
            for (int i = start[d + 1] - 1; i >= start[d]; i--) {
                int u = stations[i], p = parent[u];
                found = (found + ways[u]) % MOD;  // viz: join
                if (p != 0 && a[p] % d == 0) ways[p] = ways[p] * (ways[u] + 1) % MOD;
            }
            total = (total + mu[d] * found + MOD) % MOD;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] codes = new int[n];
        for (int i = 0; i < n; i++) codes[i] = in.nextInt();
        int[][] cables = new int[n - 1][2];
        for (int[] c : cables) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        System.out.println(countTeams(n, codes, cables));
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
