import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int length;
    static long ways;

    static void take(int other, long w) {
        if (other > length) {
            length = other;
            ways = w;
        } else if (other == length) {
            ways = (ways + w) % MOD;
        }
    }

    // Return {length, number of plans modulo 1000000007}.
    static int[] longestPlan(int m, int[] a) {
        // TODO: your code here
        return new int[] {0, 0};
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
