import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;

    static long[] fact, inv;

    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % M * inv[a - b] % M;
    }

    // Count the boarding orders with passenger x at place k, modulo 1000000007.
    static long boardingOrders(int n, int x, int k) {
        int top = 2 * n;
        fact = new long[top + 1];
        inv = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) {
            fact[i] = fact[i - 1] * i % M;  // viz: fact
        }
        long base = fact[top], power = M - 2, result = 1;
        while (power > 0) {
            if ((power & 1) == 1) result = result * base % M;
            base = base * base % M;
            power >>= 1;
        }
        inv[top] = result;
        for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = 0;
        for (int d = Math.max(0, k - 1 - (n - x)); d < Math.min(x, k); d++) {
            long before = (choose(x - 1 + d, d) - choose(x - 1 + d, d - 1) + M) % M;
            int m = k - 1 - d;
            long inside = (choose(2 * m, m) - choose(2 * m, m - 1) + M) % M;
            int u = n - x - m;
            int h = x - 1 - d;
            long after = (choose(2 * u + h, u) - choose(2 * u + h, u - 1) + M) % M;
            total = (total + before * inside % M * after) % M;  // viz: split
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), x = in.nextInt(), k = in.nextInt();
        System.out.println(boardingOrders(n, x, k));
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
