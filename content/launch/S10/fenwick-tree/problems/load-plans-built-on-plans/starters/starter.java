import java.io.*;
import java.util.*;

public class Main {
    static long[] tree;

    static void add(int i, long delta) {
        for (; i < tree.length; i += i & -i) tree[i] += delta;
    }

    static long prefix(int i) {
        long total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    // changes[k-1] = {p, h, x} makes plan k. asks[j] = {v, l, r}. Return the answers.
    static long[] planTotals(int n, int[] load, int[][] changes, int[][] asks) {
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
