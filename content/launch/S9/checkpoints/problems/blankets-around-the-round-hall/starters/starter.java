import java.io.*;
import java.util.*;

public class Main {
    // your own helper, if you need one

    // Question j has n[j] cots, m[j] colours and k[j] matching pairs. Return the list of answers.
    static long[] countColourings(int q, int[] n, int[] m, int[] k) {
        // TODO: your code here
        return new long[q];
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
