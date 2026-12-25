import java.io.*;
import java.util.*;

public class Main {

    // g[0..n-1] gains, y[0..n-1] opening years; question i is l[i], r[i], year[i]. Return {ok, best} pairs.
    static long[][] bestBlock(int n, int[] g, int[] y, int q, int[] l, int[] r, int[] year) {
        // TODO: your code here
        return new long[0][];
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
