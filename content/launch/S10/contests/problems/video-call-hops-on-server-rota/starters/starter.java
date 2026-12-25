import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;


    // rota[d][i] has '1' at j when the hop i -> j is open in table d. Question i is (n[i], t[i]).
    static long[] callRoutes(String[][] rota, long[] n, int[] t) {
        // TODO: your code here
        return new long[n.length];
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
