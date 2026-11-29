import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return b^e % MOD for 0 <= b < MOD, using recursion (no loop).
    // Base case: e == 0. Recursive case: b * powMod(b, e - 1) % MOD.
    static long powMod(long b, int e) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long b = in.nextLong();
            int e = in.nextInt();
            // TODO: b can be negative. Map it into 0 .. MOD - 1 here, before the call.
            out.append(powMod(b, e)).append('\n');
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
