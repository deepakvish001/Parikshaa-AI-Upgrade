import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % M;
            b = b * b % M;
            e >>= 1;
        }
        return r;
    }

    static long choose(long[] fact, long[] inv, int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % M * inv[a - b] % M;
    }

    // left[i] and right[i] are the edge numbers of row i (index 0 is 0).
    static long wallTile(int n, int k, int[] left, int[] right) {
        if (k == 0) return left[n];
        if (k == n) return right[n];
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
        inv[n] = power(fact[n], M - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = 0;
        for (int i = 1; i < n; i++) {
            total = (total + left[i] * choose(fact, inv, n - i - 1, k - 1) + right[i] * choose(fact, inv, n - i - 1, k - i)) % M;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int i = 1; i <= n; i++) left[i] = in.nextInt();
        for (int i = 1; i <= n; i++) right[i] = in.nextInt();
        System.out.println(wallTile(n, k, left, right));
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
