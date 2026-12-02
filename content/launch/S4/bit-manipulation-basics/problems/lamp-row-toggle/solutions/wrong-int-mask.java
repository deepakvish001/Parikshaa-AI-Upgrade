import java.io.*;
import java.util.*;

// Mistake: the mask is 1 << i with an int 1. Java takes an int shift count mod 32, so 1 << 40
// is 1 << 8, and 1 << 31 is a negative int that is sign-extended to a long with bits 31 to 63
// set. High lamps change the wrong bits. Use 1L << i.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long x = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            String op = in.next();
            int i = in.nextInt();
            if (op.equals("set")) x |= (1 << i);
            else if (op.equals("clear")) x &= ~(1 << i);
            else x ^= (1 << i);
            out.append(x).append('\n');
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
