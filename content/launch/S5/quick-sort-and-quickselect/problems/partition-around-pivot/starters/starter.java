import java.io.*;
import java.util.*;

public class Main {
    // Return the new line: every card < x, then every card == x, then every card > x, each group in its
    // old order. Fill cnt[0], cnt[1], cnt[2] with the sizes of the three groups.
    static int[] stableThreeWay(int[] a, int x, int[] cnt) {
        // TODO: your code here
        return new int[0];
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
