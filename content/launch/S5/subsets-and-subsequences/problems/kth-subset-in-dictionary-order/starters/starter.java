import java.io.*;
import java.util.*;

public class Main {
    // Append to out the k-th list, in dictionary order, among the non-empty increasing
    // lists made of the numbers lo..n. k can be about 1.15 * 10^18, so it is long.
    static void kthList(int lo, int n, long k, List<Integer> out) {
        // TODO: your code here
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
