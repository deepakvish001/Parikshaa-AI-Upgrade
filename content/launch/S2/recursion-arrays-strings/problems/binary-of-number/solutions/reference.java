import java.io.*;
import java.util.*;

public class Main {
    static void toBinary(long n, StringBuilder bits) {
        // Recursive case first: the bits of n / 2 come before the last bit.
        if (n >= 2) {
            toBinary(n / 2, bits);
        }
        // Print after the call: the deepest call (the first bit) adds its digit first.
        long bit = n % 2;
        bits.append(bit);  // viz: bit
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            StringBuilder bits = new StringBuilder();
            toBinary(n, bits);
            out.append(bits).append('\n');  // viz: print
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
