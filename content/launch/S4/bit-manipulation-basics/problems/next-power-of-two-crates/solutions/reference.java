import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            long x = in.nextLong();  // up to 10^18 < 2^60
            // x & (x - 1) removes the lowest 1 bit. It is 0 exactly when x has a single 1 bit.
            long low = x & (x - 1);
            if (low == 0) {
                out.append("YES\n");  // viz: yes
            } else {
                int h = 63 - Long.numberOfLeadingZeros(x);  // index of the highest 1 bit
                long ans = 1L << (h + 1);  // viz: next
                out.append(ans).append('\n');
            }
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
