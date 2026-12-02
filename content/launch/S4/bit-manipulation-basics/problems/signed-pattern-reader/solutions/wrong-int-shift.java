import java.io.*;
import java.util.*;

// Mistake: builds 2^w and 2^(w - 1) with the int shift 1 << w. Java uses only the low 5 bits of
// the shift count, so with w = 32, 1 << 32 is 1 and 1 << 31 is -2147483648. Every 32-bit reading
// comes out wrong; the 8-bit and 16-bit ones are fine.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int w = in.nextInt();
            long u = in.nextLong();
            long full = (1 << w) - 1;
            long s = u >= (1 << (w - 1)) ? u - (1 << w) : u;
            long v = u ^ full;
            out.append(s).append(' ').append(v).append('\n');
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
