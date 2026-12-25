import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        while (y != 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        return x;
    }

    // m + 2m + ... up to n
    static long sumOfMultiples(long m, long n) {
        long k = n / m;
        long part = m * (k * (k + 1) / 2);  // viz: part
        return part;
    }

    // sum of x in [low, high] that exactly one of a and b divides
    static long oneCoatSum(long low, long high, long a, long b) {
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
