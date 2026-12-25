import java.io.*;
import java.util.*;

public class Main {

    // Wall i has sizes[i] corners, listed one wall after another in x and y. Return one answer per place.
    static int[] wallsAround(int[] sizes, long[] x, long[] y, long[] px, long[] py) {
        // TODO: your code here
        return new int[px.length];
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
