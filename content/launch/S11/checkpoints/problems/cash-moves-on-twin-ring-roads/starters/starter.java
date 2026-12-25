import java.io.*;
import java.util.*;

public class Main {

    // columns[i] = {p, s, w, g, h}; changes[j] = {i, p, s, w, g, h}, i is 1-based.
    static long[] bestDeliveries(int[][] columns, int[][] changes) {
        // TODO: your code here
        return new long[changes.length];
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
