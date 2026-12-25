import java.io.*;
import java.util.*;

public class Main {

    // a, u, v, w, type, x, y start at index 0; villages are 1..n.
    // Return the answers of the type 2 events in order.
    static List<Long> collectWood(int n, int m, int q, int[] a, int[] u, int[] v, int[] w, int[] type, int[] x, int[] y) {
        // TODO: your code here
        return new ArrayList<>();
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
