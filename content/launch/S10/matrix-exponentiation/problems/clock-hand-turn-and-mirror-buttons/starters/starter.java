import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;


    // buttons[i] = {kind, d}: kind 0 turns by d, kind 1 mirrors with d.
    static long[] handCounts(int m, int s, long n, int[][] buttons) {
        // TODO: your code here
        return new long[m];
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
