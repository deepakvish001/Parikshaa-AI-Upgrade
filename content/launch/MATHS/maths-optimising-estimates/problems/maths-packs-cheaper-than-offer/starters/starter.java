import java.io.*;
import java.util.*;

public class Main {
    // pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Return {lower, equal} per offer.
    static int[][] countCheaper(int n, int q, long[] price, long[] gram, long[] x, long[] y) {
        // TODO: your code here
        return new int[q][2];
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
