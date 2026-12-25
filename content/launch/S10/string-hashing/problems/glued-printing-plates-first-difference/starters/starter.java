import java.io.*;
import java.util.*;

public class Main {

    // words[v] is null for a glued plate v (1-based), made of a[v] and b[v]
    static long[] firstDifferences(String[] words, int[] a, int[] b, int[][] asks) {
        // TODO: your code here
        return new long[asks.length];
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
