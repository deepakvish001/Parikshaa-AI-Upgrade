import java.io.*;
import java.util.*;

public class Main {
    // a is sorted. Append to out every distinct way to finish cur with items from a[start..]
    // whose prices add up to exactly left, one bundle per line, in dictionary order.
    static void buildBundles(int[] a, int start, int left, ArrayList<Integer> cur, StringBuilder out) {
        // TODO: your code here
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
