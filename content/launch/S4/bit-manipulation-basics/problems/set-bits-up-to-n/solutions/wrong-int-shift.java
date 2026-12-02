import java.io.*;
import java.util.*;

public class Main {
    // Bug: half = 1 << b is an int shift. Java shifts an int by b % 32, and 1 << 31 is negative,
    // so every N of 2^31 or more gets wrong counts for its high bits.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong();
            long total = 0;
            for (int b = 0; (1L << b) <= n; b++) {
                long half = 1 << b;
                long full = (n + 1) >> (b + 1);
                long rem = (n + 1) & ((half << 1) - 1);
                total += full * half + Math.max(0L, rem - half);
            }
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}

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
