import java.io.*;
import java.util.*;

// Mistake: builds the mask with the int 1. Java takes an int shift count modulo 32, so a block of 32 bits or
// more, or a block above bit 31, gives a wrong mask, and a negative int mask is sign-extended to 64 bits.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            int l = in.nextInt(), r = in.nextInt();
            int mask = ((1 << (r - l + 1)) - 1) << l;
            out.append(x ^ mask).append('\n');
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
