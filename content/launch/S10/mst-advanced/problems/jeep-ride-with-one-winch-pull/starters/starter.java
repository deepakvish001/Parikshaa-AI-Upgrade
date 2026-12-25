import java.io.*;
import java.util.*;

public class Main {

    // Return the smallest engine strength of every trip, -1 when impossible.
    static int[] winchStrength(int n, int m, int q, int[] u, int[] v, int[] w, int[] a, int[] b) {
        // TODO: your code here
        return new int[q];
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
