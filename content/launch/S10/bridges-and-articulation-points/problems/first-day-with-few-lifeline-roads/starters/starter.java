import java.io.*;
import java.util.*;

public class Main {
    static int top(int[] group, int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    }

    // Return the first day at whose end at most k roads are lifelines, 0 or -1.
    static int fewLifelinesDay(int n, int k, int[][] old, int[][] plan) {
        // TODO: your code here
        return -1;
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
