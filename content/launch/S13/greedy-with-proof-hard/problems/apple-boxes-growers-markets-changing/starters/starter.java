import java.io.*;
import java.util.*;

public class Main {
    // Change number i is t[i] and x[i] as in the input, x from 1. Return the q + 1 answers.
    static long[] mostBoxes(int w, int[] growers, int[] markets, int[] t, int[] x) {
        // TODO: your code here
        return new long[t.length + 1];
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
