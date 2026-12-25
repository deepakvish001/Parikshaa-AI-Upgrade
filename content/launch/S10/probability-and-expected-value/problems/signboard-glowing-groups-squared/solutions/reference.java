import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long expectedBill(int[] a, int[][] wires) {
        int n = a.length;
        int[] head = new int[n], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int k = 0;
        for (int[] wire : wires) {
            for (int side = 0; side < 2; side++) {
                int u = wire[side] - 1;
                to[k] = wire[1 - side] - 1;
                next[k] = head[u];
                head[u] = k++;
            }
        }
        int[] parent = new int[n], order = new int[n];
        parent[0] = -1;
        int size = 1;
        for (int i = 0; i < n; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = next[e])
                if (to[e] != parent[v]) {
                    parent[to[e]] = v;
                    order[size++] = to[e];
                }
        }
        long hundred = power(100, M - 2);
        long[][] off = new long[n][], on = new long[n][];
        for (int i = 0; i < n; i++) {
            long p = a[i] * hundred % M;
            off[i] = new long[] {(1 - p + M) % M, 0, 0};
            on[i] = new long[] {p, p, p};  // viz: bulb
        }
        for (int i = n - 1; i > 0; i--) {
            int c = order[i], v = parent[c];
            long[] x = off[c], y = on[c];
            for (int joined = 0; joined < 2; joined++) {
                long[] t = joined == 1 ? on[v] : off[v];
                long W = (x[0] + y[0]) % M;
                long S = (x[1] + y[1] - joined * y[0] + M) % M;
                long Q = (x[2] + y[2] - joined * ((2 * y[1] - y[0] + M) % M) + M) % M;
                long w = t[0], s = t[1], q = t[2];
                t[0] = w * W % M;
                t[1] = (s * W + w * S) % M;
                t[2] = (q * W + 2 * s % M * S + w * Q) % M;  // viz: join
            }
        }
        return (off[0][2] + on[0][2]) % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] wires = new int[n - 1][];
        for (int i = 0; i < n - 1; i++) wires[i] = new int[] {in.nextInt(), in.nextInt()};
        System.out.println(expectedBill(a, wires));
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
