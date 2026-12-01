import java.io.*;
import java.util.*;

public class Main {
    // Runner i can wear any pair with lo[i] <= size <= hi[i]. sizes[j] is the size of pair j.
    // Each runner gets at most one pair, and each pair goes to at most one runner.
    // Return the largest number of runners who get spikes.
    static int mostRunners(long[] lo, long[] hi, long[] sizes) {
        // TODO: your code here
        return -1;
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
