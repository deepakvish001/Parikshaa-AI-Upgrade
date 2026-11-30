import java.io.*;
import java.util.*;

public class Main {
    // Pick / not-pick over the items w[i..end-1]: store the sum of every choice in out.
    // Sums reach 3.6 * 10^13: use long.
    static void listSums(long[] w, int i, int end, long s, long[] out) {
        // TODO: your code here
    }

    // Return the largest total <= W of some set of the values in w (0 if none fits).
    // Split w into two halves, list the sums of each half, sort one, binary search.
    static long bestLoad(long[] w, long W) {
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
