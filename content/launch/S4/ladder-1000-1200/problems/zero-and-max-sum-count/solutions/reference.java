import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            // Every switch is off for exactly 1 of the n students: n choices per switch, n^k lists.
            // n can be up to 10^18, so reduce it below MOD before any multiplication.
            long base = n % MOD;  // viz: base
            long e = k;
            long ans = 1;
            while (e > 0) {
                if ((e & 1) == 1) ans = ans * base % MOD;  // both factors < MOD: fits in long
                base = base * base % MOD;
                e >>= 1;  // viz: step
            }
            out.append(ans).append('\n');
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
