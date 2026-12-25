import java.io.*;
import java.util.*;

public class Main {
    // helpers you need go here

    // to[i] for i = 1..n; question j is (vs[j], ks[j]). Return all the answers.
    static int[] countPulses(int n, int[] to, int[] vs, long[] ks) {
        // TODO: your code here
        return new int[vs.length];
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
