import java.io.*;
import java.util.*;

public class Main {

    // a[0..n-1] are the pages; question i is l[i], r[i] (from 1), u[i], d[i]. Return {T, cost} for each.
    static long[][] bestThickness(int n, int[] a, int q, int[] l, int[] r, int[] u, int[] d) {
        // TODO: your code here
        return new long[0][];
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
