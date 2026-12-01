import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long v = 0;  // the true value mod MOD, always in 0..MOD - 1
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long x = in.nextLong();  // up to 10^18, fits in long (limit about 9.2 * 10^18)
            long r = x % MOD;  // reduce x first: now 0 <= r < MOD
            if (op.equals("+")) {
                v = (v + r) % MOD;  // viz: add
            } else if (op.equals("-")) {
                v = (v - r + MOD) % MOD;  // viz: sub
            } else {
                v = v * r % MOD;  // viz: mul
            }
            out.append(v).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
