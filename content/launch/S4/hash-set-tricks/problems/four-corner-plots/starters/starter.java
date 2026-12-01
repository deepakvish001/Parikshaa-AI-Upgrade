import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n], ys = new long[n];   // (xs[p], ys[p]) is peg p
        for (int p = 0; p < n; p++) {
            xs[p] = in.nextLong();
            ys[p] = in.nextLong();
        }
        // TODO: count the plots: rectangles with sides along the axes, area > 0,
        // and a peg at each of the 4 corners
        System.out.println(0);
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
