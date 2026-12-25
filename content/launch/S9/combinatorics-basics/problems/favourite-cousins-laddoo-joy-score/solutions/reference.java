import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static final int TOP = 2000001;
    static long[] fact = new long[TOP], invFact = new long[TOP];

    static void build() {
        fact[0] = 1;
        for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
        long base = fact[TOP - 1], out = 1;
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) out = out * base % MOD;
        invFact[TOP - 1] = out;
        for (int i = TOP - 1; i > 0; i--) invFact[i - 1] = invFact[i] * i % MOD;
    }

    static long totalJoy(int n, int k, int m) {
        int top = n + k - 1, take = k + m - 1;
        if (take > top) return 0;
        return fact[top] * invFact[take] % MOD * invFact[top - take] % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        build();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
            out.append(totalJoy(n, k, m)).append('\n');  // viz: ask
        }
        System.out.print(out);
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
