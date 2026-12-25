import java.io.*;
import java.util.*;

public class Main {
    // smallest x >= 1 with a^x = b (mod m), for a coprime to m, or -1
    static long firstLog(long a, long b, long m) {
        // TODO: your code here
        return -1;
    }

    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    static long countNights(long a, long b, long m, long L, long R) {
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
