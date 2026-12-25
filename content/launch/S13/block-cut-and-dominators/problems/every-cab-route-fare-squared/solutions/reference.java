import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353;

    // a group is {count, sum of lengths, sum of squares}
    static long[] shift(long[] g, long d) {
        d %= M;
        return new long[] {g[0], (g[1] + d * g[0]) % M, (g[2] + 2 * d * g[1] + d * d % M * g[0]) % M};
    }

    static long[] plus(long[] a, long[] b) {
        return new long[] {(a[0] + b[0]) % M, (a[1] + b[1]) % M, (a[2] + b[2]) % M};
    }

    // sum of (x + y)^2 for every x in one group and every y in the other
    static long glue(long[] a, long[] b) {
        return (a[2] * b[0] + 2 * a[1] * b[1] + a[0] * b[2]) % M;
    }

    // road i joins u[i] and v[i] and has length w[i]. Return the sum modulo 998244353.
    static long totalFare(int n, int[] u, int[] v, int[] w) {
        int m = u.length;
        int[] start = new int[n + 2];
        for (int i = 0; i < m; i++) {
            start[u[i]]++;
            start[v[i]]++;
        }
        for (int a = 1; a <= n + 1; a++) start[a] += start[a - 1];
        int[] near = new int[2 * m], len = new int[2 * m];
        for (int i = 0; i < m; i++) {
            near[--start[u[i]]] = v[i];
            len[start[u[i]]] = w[i];
            near[--start[v[i]]] = u[i];
            len[start[v[i]]] = w[i];
        }
        int[] pos = start.clone(), up = new int[n + 1], above = new int[n + 1], when = new int[n + 1];
        int[] order = new int[n], stack = new int[n];
        int seen = 1, top = 1;
        order[0] = stack[0] = 1;
        when[1] = 1;
        while (top > 0) {
            int a = stack[top - 1];
            if (pos[a] == start[a + 1]) {
                top--;
                continue;
            }
            int j = pos[a]++, x = near[j];
            if (when[x] != 0) continue;
            order[seen++] = x;
            when[x] = seen;
            up[x] = a;
            above[x] = len[j];
            stack[top++] = x;
        }
        long[][] group = new long[n + 1][];
        boolean[] onRing = new boolean[n + 1];  // is the road to the parent on a ring?
        for (int x = 1; x <= n; x++)
            for (int j = start[x]; j < start[x + 1]; j++)
                if (when[near[j]] < when[x] && near[j] != up[x])  // this road closes a ring
                    for (int y = x; y != near[j]; y = up[y]) onRing[y] = true;
        long total = 0;
        for (int i = n - 1; i >= 0; i--) {
            int a = order[i];
            group[a] = new long[] {1, 0, 0};
            List<long[]> parts = new ArrayList<>();
            for (int j = start[a]; j < start[a + 1]; j++) {
                int x = near[j];
                if (when[x] < when[a] || up[x] == a) continue;
                long all = len[j];  // a ring whose top is a and whose last crossing is x
                for (int y = x; y != a; y = up[y]) all += above[y];
                long[] part = {0, 0, 0}, back = part, ahead = part;
                long p = len[j];
                for (int y = x; y != a; y = up[y]) {
                    long[] one = shift(group[y], p), two = shift(group[y], all - p);
                    total += glue(back, one) + glue(ahead, two);  // viz: ring
                    back = plus(back, shift(group[y], M - p));
                    ahead = plus(ahead, one);
                    part = plus(part, plus(one, two));
                    p += above[y];
                }
                parts.add(part);
            }
            for (int j = start[a]; j < start[a + 1]; j++) {
                int x = near[j];
                if (up[x] == a && !onRing[x]) parts.add(shift(group[x], len[j]));
            }
            for (long[] part : parts) {
                total += glue(group[a], part);
                group[a] = plus(group[a], part);  // viz: join
            }
            total %= M;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(totalFare(n, u, v, w));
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
