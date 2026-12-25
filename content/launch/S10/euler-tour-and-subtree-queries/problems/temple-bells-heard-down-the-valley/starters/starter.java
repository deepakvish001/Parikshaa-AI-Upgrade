import java.io.*;
import java.util.*;

public class Main {
    // parent[v], len[v] for v = 2..n and reach[v] for v = 1..n. Return the counts for villages 1..n.
    static int[] bellsHeard(int n, int[] parent, int[] len, long[] reach) {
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
