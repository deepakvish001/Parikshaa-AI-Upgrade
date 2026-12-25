import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] fact, inv;

    static long power(long b, long e) {
        long out = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) out = out * b % MOD;
        return out;
    }

    static long choose(int a, int b) {
        if (a < 0 || b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    static long totalWaste(String s, int r) {
        int n = s.length();
        int q = 0;
        for (int i = 0; i < n; i++)
            if (s.charAt(i) == '?') q++;
        fact = new long[n + 1];
        inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long fixedFixed = choose(q, r), markFixed = choose(q - 1, r - 1);
        long fixedMark = choose(q - 1, r), markMark = choose(q - 2, r - 1);
        long ones = 0, marks = 0, total = 0;
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == '0') {
                total = (total + ones * fixedFixed + marks * markFixed) % MOD;  // viz: spark
            } else if (ch == '?') {
                total = (total + ones * fixedMark + marks * markMark) % MOD;  // viz: unknown
                marks++;
            } else {
                ones++;  // viz: bomb
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int r = in.nextInt();
        String s = in.next();
        System.out.println(totalWaste(s, r));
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
