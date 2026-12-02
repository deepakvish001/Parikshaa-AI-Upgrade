import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        final int ODD = 0xAAAAAAAA;   // bits 1, 3, 5, ..., 31 (bits are numbered from 0)
        final int EVEN = 0x55555555;  // bits 0, 2, 4, ..., 30
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            // The value can be 4294967295, too big for parseInt, so read a long and keep its 32 bits.
            int x = (int) in.nextLong();
            int odd_part = x & ODD;
            int even_part = x & EVEN;  // viz: split
            // >>> fills with 0. The signed >> would copy bit 31 back in when it is set.
            int y = (odd_part >>> 1) | (even_part << 1);  // viz: join
            out.append(Integer.toUnsignedString(y)).append('\n');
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
