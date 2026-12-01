import java.io.*;
import java.util.*;

public class Main {
    // h[i] is the height of camp i. Going up by d metres needs one rope or d units of energy.
    // Going down or level is free. Return the index of the farthest camp you can reach from camp 0.
    static int farthestCamp(long[] h, int ropes, long energy) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
