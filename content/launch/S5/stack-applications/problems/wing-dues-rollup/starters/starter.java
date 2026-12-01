import java.io.*;
import java.util.*;

public class Main {
    static int[] outV;
    static long[] outT;

    // kids[v] lists the juniors of v in increasing order; dues[v] is v's own dues; par[v] her senior.
    // Fill outV and outT (size n) with the people in the order they report and their totals:
    // own dues plus the totals of all juniors. Use your own stack, not recursion. Totals need long.
    static void reportOrder(int n, int[][] kids, long[] dues, int[] par) {
        // TODO: your code here
        outV = new int[0];
        outT = new long[0];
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
