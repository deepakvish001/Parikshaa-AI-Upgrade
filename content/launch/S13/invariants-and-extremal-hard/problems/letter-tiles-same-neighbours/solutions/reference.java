import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;
    static final int TOP = 200000;
    static long[] fact, back;

    static void prepare() {
        fact = new long[TOP + 1];
        back = new long[TOP + 1];
        fact[0] = 1;
        for (int i = 1; i <= TOP; i++) fact[i] = fact[i - 1] * i % MOD;
        long r = 1, b = fact[TOP];
        for (long e = MOD - 2; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        back[TOP] = r;
        for (int i = TOP; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    }

    // s uses the first k letters. Return the number of reachable strings modulo MOD.
    static long countRows(int k, String s) {
        if (fact == null) prepare();
        char[] stack = new char[s.length()];
        int size = 0;
        for (char c : s.toCharArray()) {
            if (size > 1 && stack[size - 2] == c) size--;
            else stack[size++] = c;  // viz: push
        }
        int steps = s.length() - 1, trips = (s.length() - size) / 2;
        long total = 0, power = 1, before = 0;
        for (int i = 0; i <= trips; i++) {
            long ways = fact[steps] * back[i] % MOD * back[steps - i] % MOD;
            total = (total + (ways - before) * power) % MOD;
            before = ways;
            power = power * (k - 1) % MOD;
        }
        return total < 0 ? total + MOD : total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            String s = in.next();
            out.append(countRows(k, s)).append('\n');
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
