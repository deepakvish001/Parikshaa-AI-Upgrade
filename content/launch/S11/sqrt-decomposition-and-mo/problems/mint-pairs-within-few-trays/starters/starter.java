import java.io.*;
import java.util.*;

public class Main {
    // mint is 0-based: mint[i] is the mint of tray i. Return one count for each question (a[k], b[k]).
    static long[] mintPairs(int n, int D, int[] mint, int[] a, int[] b) {
        // TODO: your code here
        return new long[a.length];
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
