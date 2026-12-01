import java.io.*;
import java.util.*;

public class Main {
    // Number of R beads among the first p beads of N(k), for 0 <= p <= 2^k - 1.
    // N(k) = N(k - 1) + "G" + flip(N(k - 1)); one call per level, at most 60 deep.
    // p can be close to 2^60, so it is long, and every shift is 1L << ..., never 1 << ...
    static long redPrefix(int k, long p) {
        if (k == 1) {
            long res = p;  // viz: base
            return res;
        }
        long mid = 1L << (k - 1);  // the middle bead, always G
        if (p < mid) {
            // Leap of faith: the first p beads all lie in the copy of N(k - 1).
            long res = redPrefix(k - 1, p);  // viz: left
            return res;
        }
        // The first q beads of flip(N(k - 1)) are its last q beads, mirrored and with R and G swapped.
        // Their R count is q - (R in the last q beads of N(k - 1)), and the R of N(k - 1) cancel:
        // answer = q + redPrefix(k - 1, 2^k - 1 - p).
        long q = p - mid;
        long back = (1L << k) - 1 - p;
        long sub = redPrefix(k - 1, back);
        long res = q + sub;  // viz: right
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            long p = in.nextLong();
            out.append(redPrefix(k, p)).append('\n');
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
