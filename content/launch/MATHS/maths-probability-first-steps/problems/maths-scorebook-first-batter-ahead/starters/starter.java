import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] b, int v) {
        return 0;
    }

    // Return {p, q} in lowest terms, or {-1, 0} if no pair has total at least T.
    static long[] aheadChance(int T, int[] a, int[] b) {
        // TODO: your code here
        return new long[] {0, 1};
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
