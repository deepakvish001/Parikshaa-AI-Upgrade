import java.io.*;
import java.util.*;

public class Main {
    // Return the old pass with bits i..j replaced by plan.
    static long putDays(long old, long plan, int i, int j) {
        long mask = ((1L << (j - i + 1)) - 1) << i;  // viz: mask
        long kept = old & ~mask;  // viz: clear
        return kept | (plan << i);  // viz: write
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long old = in.nextLong();
            long plan = in.nextLong();
            int i = in.nextInt();
            int j = in.nextInt();
            out.append(putDays(old, plan, i, j)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
