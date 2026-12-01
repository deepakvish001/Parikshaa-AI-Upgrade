import java.io.*;
import java.util.*;

public class Main {
    // b^e % m for 0 <= b < m. Each call halves e, so the depth is about log2(e) + 2.
    static long fastPow(long b, long e, long m) {
        // Base case: b^0 = 1, and 1 % m makes it 0 when m = 1.
        if (e == 0) {
            return 1 % m;  // viz: base
        }
        // Leap of faith: half = b^(e / 2) % m. Compute it ONCE, then square it.
        long half = fastPow(b, e / 2, m);
        // half < m <= 10^9, so half * half < 10^18 fits in long.
        long result = half * half % m;
        // If e is odd, e = 2 * (e / 2) + 1, so one more factor b is needed. b < m too.
        if (e % 2 == 1) result = result * b % m;
        return result;  // viz: back
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long b = in.nextLong(), e = in.nextLong(), m = in.nextLong();
            // Reduce b first: b can be 10^18, and result * b would overflow 64 bits.
            b %= m;
            long answer = fastPow(b, e, m);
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
