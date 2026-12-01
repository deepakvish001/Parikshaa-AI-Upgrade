import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long x = in.nextLong();  // below 2^63, so it fits in a long
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            String op = in.next();
            int i = in.nextInt();
            long mask = 1L << i;  // 1L: a 64-bit 1, so i up to 62 is safe
            if (op.equals("set")) {
                x = x | mask;  // viz: set
            } else if (op.equals("clear")) {
                x = x & ~mask;  // viz: clear
            } else {
                x = x ^ mask;  // viz: flip
            }
            out.append(x).append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
