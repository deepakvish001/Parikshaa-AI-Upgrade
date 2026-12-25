import java.io.*;
import java.util.*;

public class Main {
    // s[i] is the spice of counter i (1-based); lane k goes from from[k] to to[k], from[k] < to[k].
    // Return the largest middle spice over trails from 1 to n, or -1.
    static int bestMiddle(int n, int[] s, int[] from, int[] to) {
        // TODO: your code here
        return -1;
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
