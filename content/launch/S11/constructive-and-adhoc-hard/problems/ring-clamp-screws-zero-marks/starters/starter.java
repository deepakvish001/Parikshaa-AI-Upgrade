import java.io.*;
import java.util.*;

public class Main {
    // Return the n counts of turns (pair i = screws i and i+1), fewest in total, or an empty array if impossible.
    static long[] screwTurns(int n, long m, long[] a) {
        // TODO: your code here
        return new long[0];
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
