import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            int l = in.nextInt(), r = in.nextInt();
            // 1L, not 1: the shift must be 64-bit. For r - l + 1 = 63, 1L << 63 is Long.MIN_VALUE and
            // subtracting 1 wraps to Long.MAX_VALUE, which is exactly 63 ones (Java wraps, it is defined).
            long ones = (1L << (r - l + 1)) - 1;  // viz: ones
            long mask = ones << l;  // viz: mask
            // XOR with 1 flips a bit, XOR with 0 keeps it.
            long y = x ^ mask;  // viz: flip
            out.append(y).append('\n');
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
