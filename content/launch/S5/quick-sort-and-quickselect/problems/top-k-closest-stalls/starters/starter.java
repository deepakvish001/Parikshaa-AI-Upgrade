import java.io.*;
import java.util.*;

public class Main {
    // Return the positions of the k stalls nearest to home h, ordered by distance and, for equal
    // distances, by smaller position. Distances reach 3 * 10^9, so use long for them.
    // Find the k-th smallest (distance, position) key with quickselect, then sort only the k chosen keys.
    static int[] closestK(int[] p, int h, int k) {
        // TODO: your code here
        return new int[0];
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
