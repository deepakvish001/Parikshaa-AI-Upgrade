import java.io.*;
import java.util.*;

public class Main {
    static int[] lft = new int[400000], rgt = new int[400000], num = new int[400000];
    static long[] tot = new long[400000];
    static int used = 1;

    // add your own helpers here

    // w[i] and parent[i] are for moulds numbered from 1 (parent[1] is 0). Each order is {u, v, a, b}.
    static long[] recastCost(int[] w, int[] parent, int[][] orders) {
        // TODO: your code here
        return new long[0];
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
