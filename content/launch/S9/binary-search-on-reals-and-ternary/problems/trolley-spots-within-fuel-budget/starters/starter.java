import java.io.*;
import java.util.*;

public class Main {
    static long cost(long x, int[] pos, int[] reach, int[] rate) {
        long total = 0;
        for (int i = 0; i < pos.length; i++) total += rate[i] * Math.max(0, Math.abs(x - pos[i]) - reach[i]);
        return total;
    }

    // Return the length of the affordable positions, or -1.
    static double goodStretch(int[] pos, int[] reach, int[] rate, long budget) {
        // TODO: your code here
        return -1;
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
