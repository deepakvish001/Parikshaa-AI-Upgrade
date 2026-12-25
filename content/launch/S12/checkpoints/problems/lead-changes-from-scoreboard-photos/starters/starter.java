import java.io.*;
import java.util.*;

public class Main {
    // most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left
    static long swings(long d, int last, long up, long down) {
        // TODO: most changes inside one gap
        return 0;
    }

    static void relax(long[] next, long margin, int leader, long u, long v, long c, long p, long q) {
        // TODO: apply one gap
        return;
    }

    // a[i], b[i] are the votes in photo i. Return the most lead changes, or -1.
    static long maxLeadChanges(long[] a, long[] b) {
        // TODO: your code here
        return -1;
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
