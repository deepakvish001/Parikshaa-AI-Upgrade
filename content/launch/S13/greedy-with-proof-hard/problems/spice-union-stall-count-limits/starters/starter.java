import java.io.*;
import java.util.*;

public class Main {
    static final long NO_PLAN = -1000000000000000000L;


    // All arrays are 1-based (index 0 is not used). Return the total or NO_PLAN.
    static long bestStalls(int n, int[] parent, int[] gain, int[] lo, int[] hi) {
        // TODO: your code here
        return NO_PLAN;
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
