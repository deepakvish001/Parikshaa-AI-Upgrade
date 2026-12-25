import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long countCabinets(int n, int[] path) {
        int top = 2 * n + 2;
        long[] fact = new long[top];
        long[] inv = new long[top];
        fact[0] = 1;
        for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % M;
        inv[top - 1] = power(fact[top - 1], M - 2);
        for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        int lo = 0, hi = n + 1;
        long result = 1;
        int d = path.length;
        for (int j = 0; j < d; j++) {
            int key = path[j];
            if (key <= lo || key >= hi) return 0;
            if (j + 1 == d) {
                result = result * catalan(key - lo - 1, fact, inv) % M * catalan(hi - key - 1, fact, inv) % M;  // viz: last
            } else if (path[j + 1] < key) {
                result = result * catalan(hi - key - 1, fact, inv) % M;  // viz: left
                hi = key;
            } else {
                result = result * catalan(key - lo - 1, fact, inv) % M;  // viz: right
                lo = key;
            }
        }
        return result;
    }

    static long catalan(int m, long[] fact, long[] inv) {
        return fact[2 * m] * inv[m] % M * inv[m + 1] % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] path = new int[in.nextInt()];
        for (int i = 0; i < path.length; i++) path[i] = in.nextInt();
        System.out.println(countCabinets(n, path));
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
