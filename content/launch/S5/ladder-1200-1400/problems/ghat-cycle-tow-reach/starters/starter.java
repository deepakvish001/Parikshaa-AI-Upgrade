import java.io.*;
import java.util.*;

public class Main {
    // h[i]: height of point i. E: energy units. k: tractor tows.
    // Return the index of the furthest point Arjun can reach from point 0.
    static int furthestPoint(long[] h, long E, int k) {
        // TODO: your code here
        return 0;
    }

    // Return the least energy needed to reach the last point with k tows (can pass 2^31).
    static long leastEnergy(long[] h, int k) {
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
