import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // roads[i] = {u, v} from u to v, dark[i] = {t, x}. Return the number of routes modulo 10^9 + 7.
    static long countRoutes(int n, int[][] roads, long[][] dark, long total) {
        // TODO: your code here
        return 0;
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
