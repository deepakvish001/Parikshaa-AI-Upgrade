import java.io.*;
import java.util.*;

public class Main {

    static long modPow(long b, int e, int p) {
        return 0;
    }

    // p is prime. Return the number of pairs i < j for every signal 0..p-1, modulo MOD.
    static int[] signalCounts(int p, int[] keys) {
        // TODO: your code here
        return new int[p];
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
