import java.io.*;
import java.util.*;

public class Main {
    // to, w, b are for transformers 1..n. Return {lines, stop} for every test (ss[t], es[t]).
    static long[][] runPulses(int n, int[] to, int[] w, int[] b, int[] ss, long[] es) {
        // TODO: your code here
        return new long[ss.length][2];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
