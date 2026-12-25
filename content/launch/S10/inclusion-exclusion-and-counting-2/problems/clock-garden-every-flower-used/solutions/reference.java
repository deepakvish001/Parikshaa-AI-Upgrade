import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long e) {
        long result = 1;
        for (; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        return result;
    }

    static long countGardens(long n, int k) {
        long[] inverse = new long[k + 1];
        if (k >= 1) inverse[1] = 1;
        for (int i = 2; i <= k; i++) inverse[i] = MOD - (MOD / i) * inverse[(int) (MOD % i)] % MOD;
        long sign = n % 2 == 0 ? 1 : MOD - 1;
        long choose = 1, total = 0;
        for (int c = 0; c <= k; c++) {
            long base = (c - 1 + MOD) % MOD;
            long ways = (power(base, n) + sign * base) % MOD;
            long term = choose * ways % MOD;
            total = (total + ((k - c) % 2 == 0 ? term : MOD - term)) % MOD;  // viz: add
            if (c < k) choose = choose * (k - c) % MOD * inverse[c + 1] % MOD;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        System.out.println(countGardens(n, k));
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
