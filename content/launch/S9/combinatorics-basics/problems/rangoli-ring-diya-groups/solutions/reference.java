import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static final int TOP = 1000001;
    static long[] fact = new long[TOP], invFact = new long[TOP], inverse = new long[TOP];

    static void build() {
        fact[0] = fact[1] = invFact[0] = invFact[1] = inverse[1] = 1;
        for (int i = 2; i < TOP; i++) {
            inverse[i] = (MOD - MOD / i) * inverse[(int) (MOD % i)] % MOD;
            fact[i] = fact[i - 1] * i % MOD;
            invFact[i] = invFact[i - 1] * inverse[i] % MOD;
        }
    }

    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD;
    }

    static long countRings(int n, int m, int b) {
        if (m == 0) return b == 0 ? 1 : 0;
        if (m == n) return b == 1 ? 1 : 0;
        if (b == 0) return 0;
        return n * inverse[b] % MOD * choose(m - 1, b - 1) % MOD * choose(n - m - 1, b - 1) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        build();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt(), b = in.nextInt();
            out.append(countRings(n, m, b)).append('\n');  // viz: ask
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
