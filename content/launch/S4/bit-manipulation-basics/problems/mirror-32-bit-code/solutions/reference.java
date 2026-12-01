import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            // The code can be 4294967295, too big for parseInt: read a long and keep its 32 bits.
            int y = (int) in.nextLong();
            // Bits are numbered from 0; reversing sends bit i to bit 31 - i, in 5 rounds of swaps.
            // >>> fills with 0; the signed >> would copy bit 31 in when it is set.
            y = ((y >>> 1) & 0x55555555) | ((y & 0x55555555) << 1);  // viz: s1
            y = ((y >>> 2) & 0x33333333) | ((y & 0x33333333) << 2);  // viz: s2
            y = ((y >>> 4) & 0x0F0F0F0F) | ((y & 0x0F0F0F0F) << 4);  // viz: s4
            y = ((y >>> 8) & 0x00FF00FF) | ((y & 0x00FF00FF) << 8);  // viz: s8
            y = (y >>> 16) | ((y & 0x0000FFFF) << 16);  // viz: s16
            // Integer.reverse(x) does the same; the answer is printed as unsigned.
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
