import java.io.*;
import java.util.*;

public class Main {

    // The posts are anticlockwise. Return {left1, right1, left2, right2, ...}.
    static int[] countSides(long[] x, long[] y, long[] ax, long[] ay, long[] bx, long[] by) {
        // TODO: your code here
        return new int[2 * ax.length];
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
