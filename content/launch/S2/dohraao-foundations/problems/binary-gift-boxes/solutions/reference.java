import java.io.*;
import java.util.*;

public class Main {
    // The boxes of this level have the sizes lo..hi, and hi is lo or lo + 1.
    // Sizes never grow from one level to the next, so a size is new exactly
    // when it is smaller than the last size counted.
    static long countSizes(long lo, long hi, long last) {
        long fresh = 0;
        if (hi < last) {
            fresh++;
            last = hi;
        }
        if (lo < last) {
            fresh++;
            last = lo;
        }
        // Base case: every box of this level has size 1, so nothing splits any more.
        if (hi == 1) {
            return fresh;  // viz: base
        }
        long small = (lo > 1) ? lo : hi;  // viz: level
        // The next level holds the halves of the boxes that still split.
        return fresh + countSizes(small / 2, (hi + 1) / 2, last);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(countSizes(n, n, n + 1)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
