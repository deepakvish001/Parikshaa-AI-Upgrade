import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = 1000000000000000000L;
    static final long[] NOTHING = {0, -FAR, FAR};

    // first f, then g; each is {a, lo, hi}
    static long[] join(long[] f, long[] g) {
        // TODO: your code here
        return NOTHING;
    }


    // a and h are indexed 1..n, road i joins from[i] and to[i], op j is ops[j]. Return the answers of kind 2.
    static java.util.List<Long> answerTrips(int n, int[] a, int[] h, int[] from, int[] to, int[][] ops) {
        // TODO: your code here
        return new java.util.ArrayList<>();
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
