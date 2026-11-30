import java.io.*;
import java.util.*;

public class Main {
    // Return {work(m), work(m + 1)}, using workPair(m / 2).
    // The answer for n = 10^17 is about 5.66 * 10^18, so use long.
    static long[] workPair(long m) {
        // TODO: your code here
        return new long[]{0, 0};
    }

    // Return work(n): the total merging work to sort a pile of n sheets.
    static long mergeWork(long n) {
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
