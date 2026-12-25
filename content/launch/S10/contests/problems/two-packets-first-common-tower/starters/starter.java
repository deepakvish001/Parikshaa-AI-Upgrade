import java.io.*;
import java.util.*;

public class Main {
    // nxt[u] is where tower u passes the ping (nxt[0] is unused). Each query is {a, b, d}.
    static int[] meetTimes(int n, int[] nxt, int[][] queries) {
        // TODO: your code here
        return new int[queries.length];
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
