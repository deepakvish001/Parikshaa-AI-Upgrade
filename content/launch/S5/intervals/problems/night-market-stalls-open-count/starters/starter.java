import java.io.*;
import java.util.*;

public class Main {
    // ls[k], rs[k]: stall k is open from moment ls[k] until moment rs[k].
    // Return, for every moment p, how many stalls are open at p.
    static int[] stallsOpen(int[] ls, int[] rs, int[] moments) {
        // TODO: your code here
        return new int[moments.length];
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
