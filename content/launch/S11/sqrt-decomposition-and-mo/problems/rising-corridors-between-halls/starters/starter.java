import java.io.*;
import java.util.*;

public class Main {
    static final int V = 10001;
    static final int S = 100;


    // value[v] is the coin of hall v (value[0] is unused). Corridor i goes from[i] -> to[i]; change j is (x[j], w[j]).
    static long[] risingCounts(int[] start, int[] from, int[] to, int[] x, int[] w) {
        // TODO: your code here
        return new long[x.length];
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
