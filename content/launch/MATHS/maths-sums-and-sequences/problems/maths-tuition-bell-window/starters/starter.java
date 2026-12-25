import java.io.*;
import java.util.*;

public class Main {
    // how many rings happen at minutes <= x
    static long ringsUpTo(long s, long k, long x) {
        if (x < s) return 0;
        return (x - s) / k + 1;
    }

    // the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
    static long countBells(long s, long k, long low, long high) {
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
