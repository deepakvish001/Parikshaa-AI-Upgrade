import java.io.*;
import java.util.*;

public class Main {
    // boss[i] is the boss of tower i for i = 2..n. events[i] is {kind, v, x}.
    static long[] alertedFlights(int n, int[] boss, long[] flights, int[][] events) {
        // TODO: your code here
        return new long[events.length];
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
