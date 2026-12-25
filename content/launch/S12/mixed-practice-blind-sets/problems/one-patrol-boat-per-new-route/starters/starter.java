import java.io.*;
import java.util.*;

public class Main {
    static int top(int[] root, int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    static long inverse(long value, long mod) {
        long result = 1;
        for (long e = mod - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * value % mod;
            value = value * value % mod;
        }
        return result;
    }

    // a[i] is the treasury of island i + 1. Return {score, sets} after every route.
    static long[][] patrolReport(int[] a, int[][] routes) {
        // TODO: your code here
        return new long[0][2];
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
