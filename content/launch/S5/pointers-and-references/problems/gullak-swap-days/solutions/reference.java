import java.io.*;
import java.util.*;

public class Main {
    // Java passes every argument by value, so a method cannot swap two long variables of the caller.
    // Instead the two amounts live in one holder object, g[0] (Aman) and g[1] (Bina). The method gets a
    // copy of the reference to that same array, so changing g[0] and g[1] is seen by the caller.
    static void swapGullaks(long[] g) {
        long temp = g[0];
        g[0] = g[1];
        g[1] = temp;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long[] g = {in.nextLong(), in.nextLong()};
            int m = in.nextInt();
            for (int i = 0; i < m; i++) {
                String c = in.next();
                if (c.equals("S")) {
                    swapGullaks(g);  // viz: swap
                } else {
                    long x = in.nextLong();
                    if (c.equals("A")) g[0] += x;  // viz: add
                    else g[1] += x;  // viz: add
                }
            }
            out.append(g[0]).append(' ').append(g[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.next(), in.nextInt() and in.nextLong().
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
