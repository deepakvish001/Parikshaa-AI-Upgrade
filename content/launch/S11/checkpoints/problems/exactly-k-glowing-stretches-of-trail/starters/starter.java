import java.io.*;
import java.util.*;

public class Main {
    // v[0] is enclosure 1. Return the largest sum, or Long.MIN_VALUE if k stretches do not fit.
    static long bestGlow(int[] v, int k, int a, int b) {
        // TODO: your code here
        return Long.MIN_VALUE;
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
