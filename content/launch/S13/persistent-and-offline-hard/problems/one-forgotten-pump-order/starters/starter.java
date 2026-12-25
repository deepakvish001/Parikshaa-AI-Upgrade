import java.io.*;
import java.util.*;

public class Main {

    // orders[i] = {k, l, r, b}, k = 1 is fill and k = 2 is drain. Return the q totals.
    static long[] totalsWithoutOne(int[] h, int[][] orders) {
        // TODO: your code here
        return new long[orders.length];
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
