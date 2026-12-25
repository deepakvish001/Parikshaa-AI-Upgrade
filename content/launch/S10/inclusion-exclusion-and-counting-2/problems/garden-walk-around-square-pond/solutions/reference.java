import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact, inverse;

    static long walks(int dx, int dy) {
        return fact[dx + dy] * inverse[dx] % MOD * inverse[dy] % MOD;
    }

    static long countWalks(int n, int m, int x1, int y1, int x2, int y2) {
        if (x1 == 0 && y1 == 0) return 0;
        int top = n + m;
        fact = new long[top + 1];
        inverse = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        long result = 1, base = fact[top];
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        inverse[top] = result;
        for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        long total = walks(n, m);
        if (x1 > 0)
            for (int y = y1; y <= y2; y++)
                total = (total + MOD - walks(x1 - 1, y) * walks(n - x1, m - y) % MOD) % MOD;  // viz: west
        if (y1 > 0)
            for (int x = x1; x <= x2; x++)
                total = (total + MOD - walks(x, y1 - 1) * walks(n - x, m - y1) % MOD) % MOD;  // viz: south
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int x1 = in.nextInt(), y1 = in.nextInt(), x2 = in.nextInt(), y2 = in.nextInt();
        System.out.println(countWalks(n, m, x1, y1, x2, y2));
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
