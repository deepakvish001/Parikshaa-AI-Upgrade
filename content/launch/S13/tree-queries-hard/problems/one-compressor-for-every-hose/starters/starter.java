import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
    // Return the answers for the caves 1..n, with 0 in front.
    static long[] pressureNeeded(int n, int[] p, long[] a, long[] b) {
        // TODO: your code here
        return new long[n + 1];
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
