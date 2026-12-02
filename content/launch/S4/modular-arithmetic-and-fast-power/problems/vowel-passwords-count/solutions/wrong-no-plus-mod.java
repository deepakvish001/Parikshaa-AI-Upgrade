import java.io.*;
import java.util.*;

// Mistake: (total - novowel) % MOD without + MOD. After both powers are reduced, total can be the
// smaller one, and Java's % keeps the sign, so a negative number is printed.
public class Main {
    static final long MOD = 1000000007L;

    static long powerMod(long base, long e) {
        long result = 1;
        base %= MOD;
        while (e > 0) {
            if (e % 2 == 1) result = result * base % MOD;
            base = base * base % MOD;
            e /= 2;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong();
            out.append((powerMod(26, n) - powerMod(21, n)) % MOD).append('\n');
        }
        System.out.print(out);
    }
}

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
