import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Return the n answers.
    static long[] bestPlans(int n, int ropes, int[] up, long[] worth) {
        // TODO: your code here
        return new long[n];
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
