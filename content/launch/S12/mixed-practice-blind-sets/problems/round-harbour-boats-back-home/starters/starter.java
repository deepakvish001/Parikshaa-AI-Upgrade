import java.io.*;
import java.util.*;

public class Main {
    static List<long[]> primesOf(long x) {
        List<long[]> found = new ArrayList<>();
        for (long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
            int k = 0;
            while (x % p == 0) {
                x /= p;
                k++;
            }
            if (k > 0) found.add(new long[] {p, k});
        }
        if (x > 1) found.add(new long[] {x, 1});
        return found;
    }

    // Return the number of lamps over D evenings modulo 1000000007.
    static long luckyTotal(long n, long a, long D) {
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
