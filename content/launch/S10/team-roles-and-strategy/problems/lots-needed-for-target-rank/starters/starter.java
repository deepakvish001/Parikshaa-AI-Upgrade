import java.io.*;
import java.util.*;

public class Main {
    // Return, for each target rank, the fewest further lots needed, or -1.
    static int[] lotsNeeded(int s, long p, long t, long e, int[] d, int[] solved, long[] pen, int[] targets) {
        // TODO: your code here
        return new int[targets.length];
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
