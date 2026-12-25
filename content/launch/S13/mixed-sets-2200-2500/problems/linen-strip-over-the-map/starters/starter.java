import java.io.*;
import java.util.*;

public class Main {
    // Return {p, q}: the square of the smallest width is p / q in lowest terms.
    static long[] narrowestStrip(int n, long W, int[] x, int[] y, int[] g) {
        // TODO: your code here
        return new long[] {0, 1};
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
