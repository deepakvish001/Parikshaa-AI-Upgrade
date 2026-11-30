import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // b^e % MOD for 0 <= b < MOD, with one call per step of e.
    static long powMod(long b, int e) {
        // Base case: b^0 = 1.
        if (e == 0) {
            return 1;  // viz: base
        }
        // Leap of faith: powMod(b, e - 1) is b^(e - 1) % MOD. Multiply by b once more, then take %.
        // b and rest are below MOD, so b * rest < 1.0e18 fits in long.
        long rest = powMod(b, e - 1);  // viz: back
        return b * rest % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long b = in.nextLong();
            int e = in.nextInt();
            // Map a negative b into 0 .. MOD - 1 first: in Java -2 % MOD is -2, so add MOD.
            b = (b % MOD + MOD) % MOD;
            long answer = powMod(b, e);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
