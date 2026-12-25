import java.io.*;
import java.util.*;

public class Main {
    // types[i] is the type of vehicle i + 1; a plan is {l, r, k}. Return {cap, vehicles through} for each plan.
    static int[][] fairCaps(int n, int[] types, int[][] plans) {
        // TODO: your code here
        return new int[plans.length][2];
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
