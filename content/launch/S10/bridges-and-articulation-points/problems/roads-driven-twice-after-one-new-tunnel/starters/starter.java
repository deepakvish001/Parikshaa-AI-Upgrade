import java.io.*;
import java.util.*;

public class Main {
    // helper data: the search tree where only bridges have length 1

    // plans[i] = {a, b, x, y}. Return one number for each plan.
    static int[] doubledRoads(int n, int[][] roads, int[][] plans) {
        // TODO: your code here
        return new int[plans.length];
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
