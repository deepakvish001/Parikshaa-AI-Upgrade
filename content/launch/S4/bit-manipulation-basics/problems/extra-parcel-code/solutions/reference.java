import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Codes are up to 10^18 < 2^60, so they fit in a long, and so does any XOR of them.
        // x ^ x = 0 and x ^ 0 = x: every code in both lists cancels, the extra code is left.
        long acc = 0;
        for (int k = 0; k < n; k++) {
            long v = in.nextLong();
            acc ^= v;  // viz: a
        }
        for (int k = 0; k <= n; k++) {
            long v = in.nextLong();
            acc ^= v;  // viz: b
        }
        System.out.println(acc);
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
