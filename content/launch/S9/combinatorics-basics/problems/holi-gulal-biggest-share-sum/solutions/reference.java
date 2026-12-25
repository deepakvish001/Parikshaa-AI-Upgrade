import java.io.*;
import java.util.*;

public class Main {
    static long biggestSum(int n, int k) {
        final long M = 1000000007;
        int size = n + k + 1;
        long[] fact = new long[size], inv = new long[size];
        fact[0] = 1;
        for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
        long b = fact[size - 1], e = M - 2, r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        inv[size - 1] = r;
        for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = 0;
        for (int v = 1; v <= n; v++) {
            for (int j = 1; j <= Math.min(k, n / v); j++) {
                int left = n - j * v;
                long pick = fact[k] * inv[j] % M * inv[k - j] % M;
                long ways = fact[left + k - 1] * inv[left] % M * inv[k - 1] % M;
                long term = pick * ways % M;
                total = (total + (j % 2 == 1 ? term : M - term)) % M;  // viz: term
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        System.out.println(biggestSum(n, k));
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
