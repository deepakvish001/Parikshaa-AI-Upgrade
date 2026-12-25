import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i]: minutes and cut-off of old lot i+1. Return the smallest promise for each x, or -1.
    static long[] promiseTimes(int[] d, int[] c, int[] xs) {
        // TODO: your code here
        return new long[xs.length];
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
