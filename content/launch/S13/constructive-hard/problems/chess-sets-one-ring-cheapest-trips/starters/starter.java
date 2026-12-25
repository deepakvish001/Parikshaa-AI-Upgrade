import java.io.*;
import java.util.*;

public class Main {
    // a and b are 1-based, roads[j] = {u, v, c}. Return the trips {x, y, w} in order.
    static List<long[]> cheapestTrips(int n, int[] a, int[] b, int[][] roads) {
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
