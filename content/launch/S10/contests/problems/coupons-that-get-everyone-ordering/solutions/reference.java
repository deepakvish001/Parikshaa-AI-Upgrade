import java.io.*;
import java.util.*;

public class Main {
    // t[i] and c[i] for i = 1..n; a[j] and b[j] are friends. Return the smallest total cost.
    static long cheapestCoupons(int n, int[] t, int[] c, int[] a, int[] b) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int j = 0; j < n - 1; j++) {
            to[m] = b[j];
            next[m] = head[a[j]];
            head[a[j]] = m++;
            to[m] = a[j];
            next[m] = head[b[j]];
            head[b[j]] = m++;
        }
        int[] parent = new int[n + 1], order = new int[n], kids = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = to[e];
                if (u != parent[v]) {
                    parent[u] = v;
                    order[size++] = u;
                    kids[v]++;
                }
            }
        }
        long[][] extra = new long[n + 1][];
        for (int v = 1; v <= n; v++) extra[v] = new long[kids[v]];
        int[] filled = new int[n + 1];
        long[] alone = new long[n + 1], helped = new long[n + 1], after = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            Arrays.sort(extra[v]);
            long[] prefix = new long[kids[v] + 1];
            for (int k = 0; k < kids[v]; k++) prefix[k + 1] = prefix[k] + extra[v][k];
            long[] answer = new long[2];
            for (int h = 0; h < 2; h++) {
                int need = Math.max(0, t[v] - h);
                long best = c[v] + after[v];
                if (need <= kids[v]) best = Math.min(best, after[v] + prefix[need]);
                answer[h] = best;
            }
            alone[v] = answer[0]; helped[v] = answer[1];  // viz: node
            int p = parent[v];
            if (p > 0) {
                after[p] += helped[v];
                extra[p][filled[p]++] = alone[v] - helped[v];
            }
        }
        return alone[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n + 1], c = new int[n + 1];
        for (int i = 1; i <= n; i++) t[i] = in.nextInt();
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        int[] a = new int[n - 1], b = new int[n - 1];
        for (int j = 0; j < n - 1; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        System.out.println(cheapestCoupons(n, t, c, a, b));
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
