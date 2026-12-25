import java.io.*;
import java.util.*;

public class Main {

    // aisles[i] = {a, b} is aisle i + 1. Return the rounds as arrays of aisle numbers.
    static java.util.List<int[]> sweepRounds(int n, int[][] aisles) {
        // TODO: your code here
        return new java.util.ArrayList<>();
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
