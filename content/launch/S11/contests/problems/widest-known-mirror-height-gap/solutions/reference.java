import java.io.*;
import java.util.*;

public class Main {
    // reading i says: height[v[i]] - height[u[i]] = d[i]. Return the largest known difference.
    static long widestGap(int n, int m, int[] u, int[] v, int[] d) {
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        long[] w = new long[2 * m];
        Arrays.fill(head, -1);
        int e = 0;
        for (int i = 0; i < m; i++) {
            to[e] = v[i]; w[e] = d[i]; next[e] = head[u[i]]; head[u[i]] = e++;
            to[e] = u[i]; w[e] = -d[i]; next[e] = head[v[i]]; head[v[i]] = e++;
        }
        long[] height = new long[n + 1];
        boolean[] seen = new boolean[n + 1];
        int[] order = new int[n];
        long best = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            seen[start] = true;
            order[0] = start;
            int size = 1;
            long low = 0, high = 0;
            for (int i = 0; i < size; i++) {
                int x = order[i];
                for (int k = head[x]; k >= 0; k = next[k]) {
                    int y = to[k];
                    if (seen[y]) continue;
                    seen[y] = true;
                    height[y] = height[x] + w[k];  // viz: set
                    low = Math.min(low, height[y]);
                    high = Math.max(high, height[y]);
                    order[size++] = y;
                }
            }
            best = Math.max(best, high - low);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], d = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(widestGap(n, m, u, v, d));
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
