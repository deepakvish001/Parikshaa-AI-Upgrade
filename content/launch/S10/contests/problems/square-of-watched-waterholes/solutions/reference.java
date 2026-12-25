import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long[] value, lazy;
    static int size;

    static long power(long a, long e) {
        long out = 1;
        for (; e > 0; e >>= 1, a = a * a % MOD)
            if ((e & 1) == 1) out = out * a % MOD;
        return out;
    }

    static void scale(int count, long factor) {
        for (int node = size + count; node > 1;) {
            if ((node & 1) == 1) {
                value[node - 1] = value[node - 1] * factor % MOD;
                lazy[node - 1] = lazy[node - 1] * factor % MOD;
            }
            node >>= 1;
            value[node] = (value[2 * node] + value[2 * node + 1]) % MOD * lazy[node] % MOD;
        }
    }

    // patrols[i] is {l, r, p}. Return the expected grant modulo 998244353.
    static long expectedGrant(int n, int[][] patrols) {
        long hundred = power(100, MOD - 2);
        long[] keep = new long[100], back = new long[100];
        for (int p = 1; p < 100; p++) {
            keep[p] = (100 - p) * hundred % MOD;
            back[p] = power(keep[p], MOD - 2);
        }
        int m = patrols.length;
        int[] startHead = new int[n + 2], endHead = new int[n + 2], startNext = new int[m], endNext = new int[m];
        Arrays.fill(startHead, -1);
        Arrays.fill(endHead, -1);
        for (int i = 0; i < m; i++) {
            startNext[i] = startHead[patrols[i][0]];
            startHead[patrols[i][0]] = i;
            endNext[i] = endHead[patrols[i][1] + 1];
            endHead[patrols[i][1] + 1] = i;
        }
        size = 1;
        while (size <= n) size *= 2;
        value = new long[2 * size];
        lazy = new long[2 * size];
        Arrays.fill(lazy, 1);
        long alone = 1, single = 0, pairs = 0;
        for (int y = 1; y <= n; y++) {
            long before = alone;
            for (int i = startHead[y]; i >= 0; i = startNext[i]) alone = alone * keep[patrols[i][2]] % MOD;
            for (int i = endHead[y]; i >= 0; i = endNext[i]) alone = alone * back[patrols[i][2]] % MOD;
            if (y > 1) {
                int node = size + y - 2;
                value[node] = before;
                for (node >>= 1; node > 0; node >>= 1)
                    value[node] = (value[2 * node] + value[2 * node + 1]) % MOD * lazy[node] % MOD;
            }
            for (int i = endHead[y]; i >= 0; i = endNext[i])
                if (patrols[i][0] > 1) scale(patrols[i][0] - 1, back[patrols[i][2]]);
            for (int i = startHead[y]; i >= 0; i = startNext[i])
                if (y > 1) scale(y - 1, keep[patrols[i][2]]);
            single = (single + alone) % MOD;
            pairs = (pairs + value[1]) % MOD;  // viz: hole
        }
        long all = (long) n * n % MOD;
        return ((all - 2L * n * single % MOD + single + 2 * pairs) % MOD + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] patrols = new int[m][3];
        for (int[] a : patrols) {
            a[0] = in.nextInt();
            a[1] = in.nextInt();
            a[2] = in.nextInt();
        }
        System.out.println(expectedGrant(n, patrols));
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
