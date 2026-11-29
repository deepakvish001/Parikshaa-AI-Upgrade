import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static int frames = 0;

    // Return b^e % MOD by fast power: half = fastPow(b, e / 2) ONCE, square it, times b if e is odd.
    // Take % MOD after every product. Base case: e == 0 returns 1.
    // Add 1 to frames in every call (the e == 0 call too).
    static long fastPow(long b, long e) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long b = in.nextLong() % MOD;
            long e = in.nextLong();
            frames = 0;
            long value = fastPow(b, e);
            out.append(value).append(' ').append(frames).append('\n');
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
