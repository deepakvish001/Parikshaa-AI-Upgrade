import java.io.*;
import java.util.*;

public class Main {

    // offers[j] = {l, r, v}. Return the largest total, or Long.MIN_VALUE when the limits cannot be met.
    static long bestIncome(int[] lo, int[] hi, int[][] offers) {
        // TODO: your code here
        return Long.MIN_VALUE;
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
