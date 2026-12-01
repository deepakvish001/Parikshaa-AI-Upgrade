import java.io.*;
import java.util.*;

public class Main {
    // Return the total units of water that stand on top of the pillars after the rain.
    // Water above a dip is held by a pillar on each side; it spills over the lower one.
    // Use a stack of pillars and fill the water in flat layers. The total needs a long.
    static long trappedWater(int[] h) {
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
