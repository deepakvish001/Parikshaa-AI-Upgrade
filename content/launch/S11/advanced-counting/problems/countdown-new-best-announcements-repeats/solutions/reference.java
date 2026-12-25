import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // n ratings, exactly k shouts. Return the number of different orders modulo 1000000007.
    static long countOrders(int n, int k, int[] rating) {
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        long r = 1, b = fact[n], e = MOD - 2;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        inv[n] = r;
        for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] sorted = rating.clone();
        java.util.Arrays.sort(sorted);
        long[] ways = new long[k + 1];
        ways[0] = 1;
        int placed = 0;
        for (int i = n - 1; i >= 0;) {
            int j = i;
            while (j >= 0 && sorted[j] == sorted[i]) j--;
            int c = i - j;
            int a = placed + c - 1;
            long front = fact[a] * inv[c - 1] % MOD * inv[a - c + 1] % MOD;
            long other = c > a ? 0 : fact[a] * inv[c] % MOD * inv[a - c] % MOD;
            placed += c;
            int top = Math.min(k, placed);
            for (int s = top; s >= 1; s--) ways[s] = (ways[s] * other + ways[s - 1] * front) % MOD;  // viz: group
            ways[0] = 0;
            i = j;
        }
        return ways[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] rating = new int[n];
        for (int i = 0; i < n; i++) rating[i] = in.nextInt();
        System.out.println(countOrders(n, k, rating));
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
