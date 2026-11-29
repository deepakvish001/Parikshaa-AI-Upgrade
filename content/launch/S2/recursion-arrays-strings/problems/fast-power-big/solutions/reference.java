import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static int frames = 0;

    static long fastPow(long b, long e) {
        // fastPow calls itself only once, so every call is one frame deeper: calls = depth.
        frames++;
        // Base case: b^0 = 1. This is a frame too.
        if (e == 0) {
            return 1;  // viz: base
        }
        // Leap of faith: half = b^(e / 2) % MOD. Call ONCE, then square.
        long half = fastPow(b, e / 2);
        long result = half * half % MOD;  // half < MOD, so half * half < 10^18 fits
        // e odd: e = 2 * (e / 2) + 1, so one more b.
        if (e % 2 == 1) {
            result = result * b % MOD;
        }
        return result;  // viz: back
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
            out.append(value).append(' ').append(frames).append('\n');  // viz: print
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
