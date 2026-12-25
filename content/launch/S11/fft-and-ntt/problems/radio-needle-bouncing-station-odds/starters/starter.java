import java.io.*;
import java.util.*;

public class Main {

    static int[] around(int[] a, int[] b) {
        return a;
    }

    // Return the probability (mod MOD) of every position 1..m after k turns.
    static int[] needleOdds(int m, int s, int k, int[] jumps) {
        // TODO: your code here
        return new int[m];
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
