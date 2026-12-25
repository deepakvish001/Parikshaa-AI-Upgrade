import java.io.*;
import java.util.*;

public class Main {

    // a[0..n-1] is edition 0. Order i is t[i], v[i], x[i], y[i], z[i]. Return the totals of kind 3.
    static List<Long> ledgerSums(int n, int[] a, int q, int[] t, int[] v, int[] x, int[] y, int[] z) {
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
