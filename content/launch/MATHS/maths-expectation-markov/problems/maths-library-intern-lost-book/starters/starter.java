import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;


    // Passage i joins a[i] and b[i]; x[v] and y[v] are percents for aisle v (index 0 unused). Return the answer mod P.
    static long libraryMinutes(int n, int[] a, int[] b, int[] x, int[] y) {
        // TODO: your code here
        return 0;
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
