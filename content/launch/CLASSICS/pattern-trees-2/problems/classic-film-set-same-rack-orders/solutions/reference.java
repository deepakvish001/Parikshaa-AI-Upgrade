import java.io.*;
import java.util.*;

public class Main {
    // order lists the scene numbers as filmed. Return the count of other orders, mod 1000000007.
    static long otherOrders(int n, int[] order) {
        final long mod = 1000000007L;
        long[] fact = new long[n + 1], inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n], result = 1;
        for (long e = mod - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * base % mod;
            base = base * base % mod;
        }
        inv[n] = result;
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        int[] at = new int[n + 2], before = new int[n + 2], after = new int[n + 2], below = new int[n + 2];
        long[] ways = new long[n + 2];
        Arrays.fill(ways, 1);
        for (int i = 0; i < n; i++) at[order[i]] = i + 1;
        for (int k = 1; k <= n; k++) {
            before[k] = k - 1;
            after[k] = k + 1;
        }
        for (int i = n - 1; i > 0; i--) {
            int k = order[i];
            int a = before[k], b = after[k];
            int p = at[a] > at[b] ? a : b;
            after[a] = b;
            before[b] = a;
            int s = below[p], t = below[k] + 1;
            ways[p] = ways[p] * ways[k] % mod * (fact[s + t] * inv[s] % mod * inv[t] % mod) % mod;  // viz: join
            below[p] = s + t;
        }
        return (ways[order[0]] - 1 + mod) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = in.nextInt();
        System.out.println(otherOrders(n, order));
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
