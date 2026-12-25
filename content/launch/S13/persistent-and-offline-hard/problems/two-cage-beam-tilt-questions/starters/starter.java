import java.io.*;
import java.util.*;

public class Main {

    // w[0..n-1] are the weights, plans[j] is {l, r, x}. Return the answers.
    static int[] smallestTilt(int n, int k, int[] w, int[][] plans) {
        // TODO: your code here
        return new int[plans.length];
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
