import java.io.*;
import java.util.*;

public class Main {
    static void change(int[] tree, int k, int v) {
        for (; k < tree.length; k += k & -k) tree[k] += v;
    }

    static long upto(int[] tree, int k) {
        long s = 0;
        for (; k > 0; k &= k - 1) s += tree[k];
        return s;
    }

    static long countPairs(int n, int d, int[] x, int[] r) {
        // TODO: your code here
        return 0;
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
