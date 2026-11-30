import java.io.*;
import java.util.*;

public class Main {
    // a is sorted (weakest first) and pre[i] = a[0] + ... + a[i - 1].
    // Count the ways to pick `need` more players from a[start..] so that
    // total + their skills lands in [low, high].
    static long countTeams(long[] a, long[] pre, int start, int need, long total, long low, long high) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
