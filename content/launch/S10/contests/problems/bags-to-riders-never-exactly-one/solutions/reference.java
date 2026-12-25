import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static final long[] inverseOf = new long[200005];

    static long power(long x, long e) {
        long result = 1;
        for (; e > 0; e >>= 1, x = x * x % M)
            if ((e & 1) == 1) result = result * x % M;
        return result;
    }

    // Return the number of allowed plans modulo 1000000007.
    static long bagPlans(int n, int k) {
        long total = 0, ways = 1;
        for (int i = 0; i <= Math.min(n, k); i++) {
            long term = ways * power(k - i, n - i) % M;  // viz: term
            total = (total + (i % 2 == 1 ? M - term : term)) % M;
            ways = ways * (k - i) % M * (n - i) % M * inverseOf[i + 1] % M;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        inverseOf[1] = 1;
        for (int x = 2; x < 200002; x++) inverseOf[x] = (M - M / x) * inverseOf[(int) (M % x)] % M;
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            System.out.println(bagPlans(n, k));
        }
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
