import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        a = Math.abs(a);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // grains: {protein, price}. days: {L, R, s}. Return {p, d} for each day, {0, 0} when no mix fits.
    static long[][] cheapestMix(int[][] grains, int[][] days) {
        // TODO: your code here
        return new long[days.length][2];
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
