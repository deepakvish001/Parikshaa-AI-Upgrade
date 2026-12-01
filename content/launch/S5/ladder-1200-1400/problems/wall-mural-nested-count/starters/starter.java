import java.io.*;
import java.util.*;

public class Main {
    // Mural i covers the wall from metre l[i] to metre r[i].
    // Return an array: element i is how many other murals lie fully inside mural i.
    static int[] countInside(long[] l, long[] r) {
        // TODO: your code here
        return new int[l.length];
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
