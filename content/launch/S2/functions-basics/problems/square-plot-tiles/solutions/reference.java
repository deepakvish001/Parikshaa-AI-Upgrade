import java.io.*;
import java.util.*;

public class Main {
    // Tiles on a square plot with side x. x is already long, so x * x is done in 64 bits:
    // up to 10^18, which fits (long goes up to about 9.2 * 10^18).
    static long square(long x) {
        return x * x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            long sa = square(a);  // viz: first
            long sb = square(b);  // viz: second
            long total = sa + sb;
            out.append(total).append('\n');  // viz: print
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
