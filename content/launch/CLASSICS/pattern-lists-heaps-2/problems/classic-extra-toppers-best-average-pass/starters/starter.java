import java.io.*;
import java.util.*;

public class Main {
    static double gain(int[] p, int[] t, int i) {
        return (double) (t[i] - p[i]) / ((double) t[i] * (t[i] + 1));
    }

    // p[i] of the t[i] students of class i pass. Return the best average rate.
    static double bestAverage(int[] p, int[] t, int m) {
        // TODO: your code here
        return 0.0;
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
