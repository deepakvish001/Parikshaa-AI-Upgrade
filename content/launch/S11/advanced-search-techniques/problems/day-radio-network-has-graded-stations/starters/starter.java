import java.io.*;
import java.util.*;

public class Main {

    // links[d] = {u, v}, requests[j] = {u, lo, hi, k}, stations from 1. Return the days.
    static int[] firstDays(int[] h, int[][] links, int[][] requests) {
        // TODO: your code here
        return new int[requests.length];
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
