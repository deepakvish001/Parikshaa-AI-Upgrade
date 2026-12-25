import java.io.*;
import java.util.*;

public class Main {
    static int add(HashMap<Integer, Integer> cur, int x, int top) {
        return top;
    }

    // parent[i] for i = 1..n-1 is the parent (0-based) of station i. Return n lengths.
    static int[] longestRuns(int n, int[] parent, int[] c) {
        // TODO: your code here
        return new int[n];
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
