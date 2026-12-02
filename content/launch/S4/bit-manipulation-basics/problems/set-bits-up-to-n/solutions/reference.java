import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong();
            long total = 0;   // up to about 2.6 * 10^16: 64 bits
            for (int b = 0; (1L << b) <= n; b++) {   // bits above the top bit of n are 0 on every page
                long half = 1L << b;   // 1L, not 1: an int shift uses only b % 32
                long full = (n + 1) >> (b + 1);   // whole cycles of length 2^(b+1) among 0..n
                long rem = (n + 1) & ((half << 1) - 1);   // numbers left after the whole cycles
                long ones = full * half + Math.max(0L, rem - half);   // pages with bit b set
                total += ones;   // viz: bit
            }
            out.append(total).append('\n');   // viz: answer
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
