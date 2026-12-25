import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static final int N = 200003;

    // queries[t] = {L, R, k}. Return the totals modulo 1000000007.
    static long[] teaBills(int[][] queries) {
        // TODO: your code here
        return new long[queries.length];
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
