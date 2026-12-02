import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int w = in.nextInt();
            long u = in.nextLong();
            // 1L, not 1: Java keeps only the low 5 bits of an int shift count, so 1 << 32 is 1.
            long full = (1L << w) - 1;  // w ones: 255, 65535 or 4294967295
            long s;
            // Bits are numbered from 0. The sign bit is bit w - 1, worth -2^(w - 1) in two's complement.
            if (((u >> (w - 1)) & 1) == 1) {
                s = u - (1L << w);  // viz: neg
            } else {
                s = u;  // viz: pos
            }
            // ~u would flip all 64 bits of the long, so XOR with w ones flips only the w bits.
            long v = u ^ full;  // viz: flip
            out.append(s).append(' ').append(v).append('\n');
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
