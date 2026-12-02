import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();  // x < 2^63 fits in a long, and -x does not overflow
            // -x is ~x + 1: the lowest 1 of x stays 1, every bit above it flips, so the AND keeps only that 1.
            long low = x & -x;  // viz: low
            // numberOfTrailingZeros counts the zeros below the lowest 1 of the 64-bit value.
            int i = Long.numberOfTrailingZeros(x);  // viz: index
            out.append(low).append(' ').append(i).append('\n');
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
