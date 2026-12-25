import java.io.*;
import java.util.*;

public class Main {
    // position (from 1) of the latest earlier look-alike of each bag, 0 if none
    static int[] nearestBefore(long[] w, long D) {
        // TODO: your code here
        return new int[w.length];
    }


    static int[] countClear(long[] w, long D, int[][] queries) {
        // TODO: your code here
        return new int[queries.length];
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
