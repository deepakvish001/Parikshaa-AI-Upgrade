import java.io.*;
import java.util.*;

public class Main {
    static int[] low, count, extra;

    // An event is {type, x}: a village for type 1, k for type 2. Return the answers of the type 2 events.
    static List<Integer> campStops(int n, int[] parent, int[][] events) {
        // TODO: your code here
        return new ArrayList<>();
    }

    // add helper methods here if you need them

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
