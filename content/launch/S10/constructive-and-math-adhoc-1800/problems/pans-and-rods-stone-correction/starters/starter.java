import java.io.*;
import java.util.*;

public class Main {
    // Rod j joins u[j] and v[j]. Pans are 1..n, d[0] belongs to pan 1.
    // Return {work, x1, ..., xn}, or {-1}.
    static long[] fixPans(int n, int[] d, int[] u, int[] v) {
        // TODO: your code here
        return new long[] {-1};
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
