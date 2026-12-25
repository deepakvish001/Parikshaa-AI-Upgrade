import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long countReplantings(int[] old, int[] pots) {
        int n = old.length;
        long[] fact = new long[n + 1], inverse = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        long result = 1, base = fact[n];
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        inverse[n] = result;
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        int[] beds = new int[n + 1], have = new int[n + 1];
        for (int colour : old) beds[colour]++;
        for (int colour : pots) have[colour]++;
        long[] forced = new long[n + 1];
        forced[0] = 1;
        int size = 1;
        for (int colour = 1; colour <= n; colour++) {
            int a = beds[colour], b = have[colour];
            if (a == 0 || b == 0) continue;
            int d = Math.min(a, b);
            long[] product = new long[n + 1];
            for (int j = 0; j <= d; j++) {
                long rook = fact[a] * inverse[a - j] % MOD * fact[b] % MOD * inverse[b - j] % MOD * inverse[j] % MOD;
                for (int i = 0; i < size; i++) product[i + j] = (product[i + j] + rook * forced[i]) % MOD;
            }
            size += d;
            forced = product;  // viz: colour
        }
        long total = 0;
        for (int j = 0; j < size; j++) {
            long term = forced[j] * fact[n - j] % MOD;
            total = (total + (j % 2 == 0 ? term : MOD - term)) % MOD;  // viz: sign
        }
        for (int b : have) total = total * inverse[b] % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] old = new int[n], pots = new int[n];
        for (int i = 0; i < n; i++) old[i] = in.nextInt();
        for (int i = 0; i < n; i++) pots[i] = in.nextInt();
        System.out.println(countReplantings(old, pots));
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
