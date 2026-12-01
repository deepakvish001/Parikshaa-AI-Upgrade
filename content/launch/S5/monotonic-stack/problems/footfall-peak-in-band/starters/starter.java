import java.io.*;
import java.util.*;

public class Main {
    // Return the number of stretches whose busiest day has footfall in lo..hi, and the sum of those busiest footfalls.
    // Both can pass 2^31: use 64-bit numbers.
    static long[] steadyStretches(int[] f, int lo, int hi) {
        // TODO: your code here
        return new long[] {-1, -1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
