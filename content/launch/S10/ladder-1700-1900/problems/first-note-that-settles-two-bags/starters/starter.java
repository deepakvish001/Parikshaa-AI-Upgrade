import java.io.*;
import java.util.*;

public class Main {
    static int[] up, when, flip, group;
    static int side;

    static int climb(int v) {
        side = 0;
        while (up[v] != v) {
            side ^= flip[v];
            v = up[v];
        }
        return v;
    }

    static String[] firstKnown(int n, int[][] notes, int[][] asks) {
        // TODO: your code here
        return new String[asks.length];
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
