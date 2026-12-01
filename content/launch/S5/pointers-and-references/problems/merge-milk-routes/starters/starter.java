import java.io.*;
import java.util.*;

public class Main {
    // tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none). a and b are the first
    // packets of routes A and B (0 = empty route). Relink them into one route by time (A first on equal
    // times) and return its first packet.
    static int mergeRoutes(int[] tm, int[] nxt, int a, int b) {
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
