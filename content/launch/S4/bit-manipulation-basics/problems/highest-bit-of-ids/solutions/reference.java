import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();  // x < 2^63 fits in a long
            // numberOfLeadingZeros counts the zeros above the top 1 in 64 bits, and gives 64 for 0,
            // so 64 - it is the width for every x, 0 included.
            int w = 64 - Long.numberOfLeadingZeros(x);  // viz: width
            int h = w - 1;  // viz: high
            out.append(h).append(' ').append(w).append('\n');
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
