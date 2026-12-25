import java.io.*;
import java.util.*;

public class Main {
    static double cost(double p, int[] x, int[] y, int[] w) {
        double total = 0;
        for (int i = 0; i < x.length; i++) total += w[i] * Math.sqrt((p - x[i]) * (p - x[i]) + (double) y[i] * y[i]);
        return total;
    }

    // Return the smallest total walking.
    static double bestTableCost(int[] x, int[] y, int[] w) {
        // TODO: your code here
        return 0;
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
