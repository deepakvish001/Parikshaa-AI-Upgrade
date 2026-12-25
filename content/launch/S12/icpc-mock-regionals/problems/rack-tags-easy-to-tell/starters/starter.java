import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1 << 17;


    // a has n tags; order k asks about positions l[k]..r[k] (from 1).
    static int[] clearTags(int n, int q, int d, int[] a, int[] l, int[] r) {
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
