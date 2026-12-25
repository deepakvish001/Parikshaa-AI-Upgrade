import java.io.*;
import java.util.*;

public class Main {
    static long power(long base, long e) {
        long result = 1;
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * base % 1000000007L;
            base = base * base % 1000000007L;
        }
        return result;
    }

    // Return the sum over all k^n tickets of (number of places of p) squared, modulo 1000000007.
    static long totalPrize(long n, int k, char[] p) {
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
