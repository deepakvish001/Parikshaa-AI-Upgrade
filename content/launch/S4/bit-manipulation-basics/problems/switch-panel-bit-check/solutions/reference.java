import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long x = in.nextLong();  // up to 2^63 - 1, so it needs a long
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int i = in.nextInt();
            // Shift x itself (a long) right by i; bit i lands in place 0.
            long shifted = x >> i;
            long bit = shifted & 1;  // viz: check
            out.append(bit == 1 ? "ON\n" : "OFF\n");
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
