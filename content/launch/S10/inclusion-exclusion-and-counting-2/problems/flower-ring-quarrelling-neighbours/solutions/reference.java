import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static int n;
    static int[][] pairs;
    static long[] fact;
    static int[] degree, boss, size;
    static long total;

    static int root(int x) {
        while (boss[x] != x) x = boss[x];
        return x;
    }

    static void walk(int at, int used, int chains) {
        if (at == pairs.length) {
            long term = n % MOD * fact[n - used - 1] % MOD * ((1L << chains) % MOD) % MOD;
            total = (total + (used % 2 == 1 ? MOD - term : term)) % MOD;  // viz: leaf
            return;
        }
        walk(at + 1, used, chains);
        int u = pairs[at][0], v = pairs[at][1];
        if (degree[u] == 2 || degree[v] == 2) return;
        int a = root(u), b = root(v);
        if (a == b) {
            if (size[a] == n) total = (total + (n % 2 == 0 ? 2L * n : MOD - 2L * n)) % MOD;
            return;
        }
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        int joined = chains + 1 - (degree[u] > 0 ? 1 : 0) - (degree[v] > 0 ? 1 : 0);
        boss[b] = a;
        size[a] += size[b];
        degree[u]++;
        degree[v]++;
        walk(at + 1, used + 1, joined);
        degree[u]--;
        degree[v]--;
        size[a] -= size[b];
        boss[b] = b;
    }

    static long countRings(int count, int[][] bad) {
        n = count;
        pairs = bad;
        total = 0;
        fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        degree = new int[n + 1];
        boss = new int[n + 1];
        size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            boss[i] = i;
            size[i] = 1;
        }
        walk(0, 0, 0);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] pairs = new int[m][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(countRings(n, pairs));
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
