import java.io.*;
import java.util.*;

public class Main {
    // pos[i], dir.charAt(i) describe porter i + 1. Return {porter, second} for each k in ks.
    static long[][] leaveOrder(int L, int[] pos, String dir, int[] ks) {
        // TODO: your code here
        return new long[ks.length][2];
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
