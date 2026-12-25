import java.io.*;
import java.util.*;

public class Main {
    // Batches are 0-based in a, r, b; changes holds 1-based numbers. Return the q answers.
    static long[] ovenTimes(int n, int[] a, int[] r, int[] b, int[] changes) {
        // TODO: your code here
        return new long[changes.length];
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
