import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, log, tin, size;

    // parent[v] for v = 2..n; swap k is (first[k], second[k]), 1-based. Return 1 or 0 for every swap.
    static int[] checkLog(int n, int[] parentOf, int[] entries, int[] first, int[] second) {
        // TODO: your code here
        return new int[0];
    }

    // add helper methods here if you need them

    public static void main(String[] args) throws IOException {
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
