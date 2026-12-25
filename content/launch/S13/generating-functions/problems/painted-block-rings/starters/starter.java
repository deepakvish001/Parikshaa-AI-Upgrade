import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;


    // chains[i] is the number of chains of length i, chains[0] = 1.
    // Return the numbers of painted rings of length 1..n (place i of the result, place 0 is not used).
    static long[] countRings(int n, long k, long[] chains) {
        // TODO: your code here
        return new long[n + 1];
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
