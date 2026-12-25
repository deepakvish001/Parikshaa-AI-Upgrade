import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;

    static long lucas(long m) {
        long a = 0, b = 1;
        for (int bit = 62; bit >= 0; bit--) {
            long c = a * ((2 * b - a + M) % M) % M, d = (a * a + b * b) % M;
            a = c;
            b = d;
            if (((m >> bit) & 1) == 1) {
                a = d;
                b = (c + d) % M;
            }
        }
        return (2 * b - a + M) % M;
    }
    // Return the number of safe shows that are not dull, modulo M.
    static long countShows(int n) {
        List<Integer> primes = new ArrayList<>();
        int rest = n;
        for (int p = 2; (long) p * p <= rest; p++) {
            if (rest % p == 0) {
                primes.add(p);
                while (rest % p == 0) rest /= p;
            }
        }
        if (rest > 1) primes.add(rest);
        List<int[]> blocks = new ArrayList<>();
        blocks.add(new int[] {1, 1});
        for (int q : primes) {
            int have = blocks.size();
            for (int i = 0; i < have; i++) blocks.add(new int[] {blocks.get(i)[0] * q, -blocks.get(i)[1]});  // viz: prime
        }
        long total = 0;
        for (int[] block : blocks)
            total = (total + block[1] * lucas(n / block[0]) + M) % M;  // viz: term
        long inverse = 1, base = n % M;
        for (long e = M - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) inverse = inverse * base % M;
            base = base * base % M;
        }
        return total * inverse % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) System.out.println(countShows(in.nextInt()));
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
