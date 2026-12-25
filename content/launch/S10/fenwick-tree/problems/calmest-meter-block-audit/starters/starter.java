import java.io.*;
import java.util.*;

public class Main {
    static void add(int[] tree, int at, int value) {
        for (; at < tree.length; at += at & -at) tree[at] += value;
    }

    static int upto(int[] tree, int at) {
        int s = 0;
        for (; at > 0; at -= at & -at) s += tree[at];
        return s;
    }

    // readings[0] belongs to house 1. Return {first house, out-of-order pairs}.
    static long[] calmestBlock(int n, int k, int[] readings) {
        // TODO: your code here
        return new long[] {1, 0};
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
