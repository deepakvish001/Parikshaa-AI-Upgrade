import java.io.*;
import java.util.*;

public class Main {
    // leg i goes a[i] to b[i]; no two steep legs in a row. Return {shortest length, routes mod 1000000007} or {-1, 0}.
    static long[] shortestWalk(int n, int[] a, int[] b, int[] len, int[] steep) {
        // TODO: your code here
        return new long[] {-1, 0};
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
