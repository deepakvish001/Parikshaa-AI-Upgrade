import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long tribMod(int n) {
        // The first three values are given: T(0) = 0, T(1) = 1, T(2) = 1.
        if (n < 3) {
            return (n == 0) ? 0 : 1;  // viz: small
        }
        // Keep only the last three values: a = T(i - 3), b = T(i - 2), c = T(i - 1).
        long a = 0, b = 1, c = 1;
        for (int i = 3; i <= n; i++) {
            long nxt = (a + b + c) % MOD;  // viz: step
            // Slide the window one place: the oldest value is no longer needed.
            a = b;
            b = c;
            c = nxt;
        }
        return c;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long answer = tribMod(n);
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
