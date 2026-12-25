import java.io.*;
import java.util.*;

public class Main {

    // parent[i] and length[i] for i = 2..n. Each event is {1, a, b} or {2, t, 0}.
    static long[] closedLength(int n, int[] parent, int[] length, int[][] events) {
        // TODO: your code here
        return new long[events.length];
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
