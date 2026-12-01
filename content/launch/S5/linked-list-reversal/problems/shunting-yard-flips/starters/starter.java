import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the coach after coach i (0 = none); slot 0 is a dummy in front of the rake, so nxt[0] is the
    // front coach. Cut out the coaches at places l..r, turn the piece around, and couple it after the p-th coach
    // of the rake that is left (p = 0: at the front), by changing links only.
    static void shunt(int[] nxt, int l, int r, int p) {
        // TODO: your code here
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
