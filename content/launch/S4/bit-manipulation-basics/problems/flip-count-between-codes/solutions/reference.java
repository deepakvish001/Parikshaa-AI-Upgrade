import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long a = in.nextLong(), b = in.nextLong();  // both < 2^63, so a long holds them
            // A bit of a ^ b is 1 exactly where a and b differ.
            long x = a ^ b;  // viz: xor
            // Long.bitCount counts all 64 bits; Integer.bitCount would need a cut to 32 bits.
            int d = Long.bitCount(x);  // viz: count
            // numberOfTrailingZeros(0) is 64, so the equal case is handled first.
            int j = x == 0 ? -1 : Long.numberOfTrailingZeros(x);  // viz: low
            out.append(d).append(' ').append(j).append('\n');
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
