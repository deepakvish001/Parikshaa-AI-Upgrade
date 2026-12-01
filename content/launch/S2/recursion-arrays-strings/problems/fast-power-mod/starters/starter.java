import java.io.*;
import java.util.*;

public class Main {
    // Return b^e % m for 0 <= b < m by fast power (recursion, no loop).
    // Base case: e == 0. Recursive case: half = fastPow(b, e / 2, m) ONCE, square it,
    // and multiply by b once more if e is odd. Take % m after every product.
    static long fastPow(long b, long e, long m) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long b = in.nextLong(), e = in.nextLong(), m = in.nextLong();
            // TODO: b can be up to 10^18. Reduce it mod m here, before the call.
            out.append(fastPow(b, e, m)).append('\n');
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
