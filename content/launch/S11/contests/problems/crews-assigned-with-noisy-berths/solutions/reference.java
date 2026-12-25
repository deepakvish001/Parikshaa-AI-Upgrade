import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static void transform(long[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) {
                long s = a[i];
                a[i] = a[j];
                a[j] = s;
            }
        }
        for (int len = 2; len <= n; len <<= 1) {
            long w = power(3, (MOD - 1) / len);
            if (back) w = power(w, MOD - 2);
            long[] roots = new long[len / 2];
            roots[0] = 1;
            for (int i = 1; i < len / 2; i++) roots[i] = roots[i - 1] * w % MOD;
            for (int i = 0; i < n; i += len) {
                for (int k = 0; k < len / 2; k++) {
                    long u = a[i + k], v = a[i + k + len / 2] * roots[k] % MOD;
                    a[i + k] = (u + v) % MOD;
                    a[i + k + len / 2] = (u - v + MOD) % MOD;
                }
            }
        }
        if (back) {
            long inverse = power(n, MOD - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * inverse % MOD;
        }
    }

    static long[] times(long[] a, long[] b) {
        int size = a.length + b.length - 1;
        if (Math.min(a.length, b.length) <= 40) {
            long[] c = new long[size];
            for (int i = 0; i < a.length; i++)
                for (int j = 0; j < b.length; j++) c[i + j] = (c[i + j] + a[i] * b[j]) % MOD;
            return c;
        }
        int len = 1;
        while (len < size) len <<= 1;
        long[] p = java.util.Arrays.copyOf(a, len);
        long[] q = java.util.Arrays.copyOf(b, len);
        transform(p, false);
        transform(q, false);
        for (int i = 0; i < len; i++) p[i] = p[i] * q[i] % MOD;
        transform(p, true);
        return java.util.Arrays.copyOf(p, size);
    }

    static long[] fact, inv;

    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    static long countPlans(int m, int[] x, int[] y, int t) {
        int n = x.length;
        int top = m + 2 * n + 3;
        fact = new long[top];
        inv = new long[top];
        fact[0] = 1;
        for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[top - 1] = power(fact[top - 1], MOD - 2);
        for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] head = new int[n + m + 1], next = new int[4 * n + 1], to = new int[4 * n + 1], degree = new int[n + m + 1];
        java.util.Arrays.fill(head, -1);
        int used = 0;
        for (int i = 0; i < n; i++) {
            int[] cabins = x[i] == y[i] ? new int[] {x[i]} : new int[] {x[i], y[i]};
            for (int c : cabins) {
                int v = n + c;
                to[used] = v;
                next[used] = head[i];
                head[i] = used++;
                to[used] = i;
                next[used] = head[v];
                head[v] = used++;
                degree[i]++;
                degree[v]++;
            }
        }
        boolean[] seen = new boolean[n + m + 1];
        int[] stack = new int[n + m + 1];
        java.util.PriorityQueue<long[]> heap = new java.util.PriorityQueue<>((p, q) -> Integer.compare(p.length, q.length));
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            seen[start] = true;
            int size = 0, vertices = 0, ends = 0;
            stack[size++] = start;
            while (size > 0) {
                int v = stack[--size];
                vertices++;
                ends += degree[v];
                for (int e = head[v]; e >= 0; e = next[e]) {
                    int u = to[e];
                    if (!seen[u]) {
                        seen[u] = true;
                        stack[size++] = u;
                    }
                }
            }
            int edges = ends / 2;
            long[] poly;
            if (edges == vertices) {
                poly = new long[edges / 2 + 1];
                for (int k = 0; k <= edges / 2; k++) poly[k] = edges * choose(edges - k, k) % MOD * power(edges - k, MOD - 2) % MOD;
            } else {
                poly = new long[(edges + 1) / 2 + 1];
                for (int k = 0; k <= (edges + 1) / 2; k++) poly[k] = choose(edges - k + 1, k);  // viz: part
            }
            heap.add(poly);
        }
        while (heap.size() > 1) heap.add(times(heap.poll(), heap.poll()));
        long[] ways = heap.peek();
        long total = 0;
        for (int k = t; k < ways.length; k++) {
            long term = choose(k, t) * ways[k] % MOD * fact[m - k] % MOD * inv[m - n] % MOD;
            total = (total + ((k - t) % 2 == 1 ? MOD - term : term)) % MOD;  // viz: sign
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(countPlans(m, x, y, t));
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
