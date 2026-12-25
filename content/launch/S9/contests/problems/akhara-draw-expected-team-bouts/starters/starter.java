import java.io.*;
import java.util.*;

public class Main {
    // q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Return the q answers modulo 998244353.
    static int[] expectedBouts(int n, int q, int[] l, int[] r) {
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
