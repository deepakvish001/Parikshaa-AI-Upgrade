import java.io.*;
import java.util.*;

public class Main {

    // request i is l[i], r[i], k[i], 1-based. Return answer[i] = {count, sum}.
    static long[][] clippedTotals(int n, int[] a, int[] l, int[] r, int[] k) {
        // TODO: your code here
        return new long[l.length][2];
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
