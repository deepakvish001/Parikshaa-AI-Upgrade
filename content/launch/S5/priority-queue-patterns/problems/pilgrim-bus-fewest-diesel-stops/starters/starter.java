import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest pump stops to cover dist km, starting with fuel litres (1 litre = 1 km).
    // Pump i is at km xs[i] (sorted) and gives gs[i] litres. Return -1 if the bus cannot get there.
    static int fewestStops(long dist, long fuel, long[] xs, long[] gs) {
        // TODO: your code here
        return 0;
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
