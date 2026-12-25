import java.io.*;
import java.util.*;

public class Main {
    // buffer[j] is the spare time after flight j+1. queries[k] = {i, d}, i from 1. Return {late flights, total minutes}.
    static long[][] knockOn(int n, int[] buffer, int[][] queries) {
        // TODO: your code here
        return new long[queries.length][2];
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
