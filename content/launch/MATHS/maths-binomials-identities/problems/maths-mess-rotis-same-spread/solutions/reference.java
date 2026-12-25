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

    static long choose(long[] fact, long[] inv, long a, long b) {
        return fact[(int) a] * inv[(int) b] % M * inv[(int) (a - b)] % M;
    }

    // l holds the n minimum amounts. Return the number of ways modulo 1000000007.
    static long rotiPlans(int n, int S, int c, int[] l) {
        long left = S;
        for (int v : l) left -= v;
        if (left < 0 || left > (long) n * c) return 0;
        int size = n + (int) left + 1;
        long[] fact = new long[size];
        long[] inv = new long[size];
        fact[0] = 1;
        for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
        inv[size - 1] = power(fact[size - 1], M - 2);
        for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = 0;
        long top = Math.min((long) n, left / (c + 1L));
        for (long j = 0; j <= top; j++) {
            long rest = left - j * (c + 1L);
            long term = choose(fact, inv, n, j) * choose(fact, inv, rest + n - 1, n - 1) % M;
            total = (total + (j % 2 == 1 ? M - term : term)) % M;  // viz: term
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int S = in.nextInt();
        int c = in.nextInt();
        int[] l = new int[n];
        for (int i = 0; i < n; i++) l[i] = in.nextInt();
        System.out.println(rotiPlans(n, S, c, l));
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
