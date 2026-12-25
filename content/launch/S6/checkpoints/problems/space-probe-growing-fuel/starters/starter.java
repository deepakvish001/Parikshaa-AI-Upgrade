import java.io.*;
import java.util.*;

public class Main {
    // TODO: add the helpers you need

    // f[i] is the fuel of planet i (index 0 unused); lanes are {u, v, d}; missions are {s, p}.
    static long[] finalFuel(int[] f, int[][] lanes, int[][] missions) {
        // TODO: your code here
        return new long[missions.length];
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
