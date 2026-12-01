import java.io.*;
import java.util.*;

public class Main {
    // Report k floods the track [ls[k], rs[k]); reports come in this order.
    // Return one {count, total} pair per report: after that report, the number of separate
    // flooded stretches and the total flooded length.
    static long[][] floodReports(int[] ls, int[] rs) {
        // TODO: your code here
        long[][] res = new long[ls.length][];
        for (int k = 0; k < ls.length; k++) res[k] = new long[] {0, 0};
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
