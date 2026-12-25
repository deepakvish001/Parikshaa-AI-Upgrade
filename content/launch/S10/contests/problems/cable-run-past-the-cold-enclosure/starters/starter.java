import java.io.*;
import java.util.*;

public class Main {

    // corners counter-clockwise; a run is {x1, y1, x2, y2}. Return 1 or 0 for every run.
    static int[] cableHits(int[][] corners, int[][] runs) {
        // TODO: your code here
        return new int[runs.length];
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
