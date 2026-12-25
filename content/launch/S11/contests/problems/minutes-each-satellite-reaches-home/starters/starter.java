import java.io.*;
import java.util.*;

public class Main {

    // link i joins u[i] and v[i] from minute l[i] to r[i]. Return the online minutes of satellites 1..n.
    static long[] minutesOnline(int n, int t, int[] gateways, int[] u, int[] v, int[] l, int[] r) {
        // TODO: your code here
        return new long[n];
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
