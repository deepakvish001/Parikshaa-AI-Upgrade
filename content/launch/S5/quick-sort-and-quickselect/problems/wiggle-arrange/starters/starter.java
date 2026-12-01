import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Sort a[lo..hi]: random pivot, three-way split (< v, == v, > v).
    static void quickSort3(int[] a, int lo, int hi) {
        // TODO: your code here
    }

    // Return the shop rule's line for the weights a, or null if that line is not a wave.
    static int[] waveOrder(int[] a) {
        // TODO: your code here
        return null;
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
