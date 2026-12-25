import java.io.*;
import java.util.*;

public class Main {
    // Pin i has the place (x[i], y[i]), i from 0. Return three pin numbers from 1.
    static int[] threePins(int[] x, int[] y, int k) {
        // TODO: your code here
        return new int[] {1, 2, 3};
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
