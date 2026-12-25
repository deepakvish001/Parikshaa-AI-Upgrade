import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    // w[i] are the 2b weights of atom i, for i = 1..n. Return the answers for the traps 1..n.
    static long[] hopsWithTrap(int n, int b, int s, int[][] w) {
        // TODO: your code here
        return new long[n];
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
