import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;


    // Scene v takes t[v] minutes; follow-up i goes from a[i] to b[i] with weight w[i]. Return {average, variance} mod P.
    static long[] shootStats(int n, long[] t, int[] a, int[] b, int[] w) {
        // TODO: your code here
        return new long[] {0, 0};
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
