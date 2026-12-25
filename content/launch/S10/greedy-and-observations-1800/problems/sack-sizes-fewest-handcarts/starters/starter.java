import java.io.*;
import java.util.*;

public class Main {
    // cnt[j] sacks weigh 2^j kg. Return one answer for each plan.
    static int[] fewestCarts(int n, int k, int q, int[] cap, int[] cnt, int[] trips) {
        // TODO: your code here
        return new int[q];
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
