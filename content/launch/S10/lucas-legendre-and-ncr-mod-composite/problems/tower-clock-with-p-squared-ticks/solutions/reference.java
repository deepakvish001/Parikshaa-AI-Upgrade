import java.io.*;
import java.util.*;

public class Main {
    static long power(long x, long e, long m) {
        long r = 1;
        for (x %= m; e > 0; e >>= 1, x = x * x % m)
            if ((e & 1) == 1) r = r * x % m;
        return r;
    }

    // Return {hour, minute} for each query {n[i], k[i]}.
    static long[][] clockReadings(long p, long[] n, long[] k) {
        long mod = p * p;
        int size = (int) p;
        long[] fact = new long[size], harmonic = new long[size], inverse = new long[size];
        fact[0] = 1;
        inverse[1] = 1;
        for (int i = 1; i < size; i++) {
            if (i > 1) inverse[i] = (p - p / i) * inverse[(int) (p % i)] % p;
            fact[i] = fact[i - 1] * i % mod;
            harmonic[i] = (harmonic[i - 1] + inverse[i]) % p;
        }
        long[][] answers = new long[n.length][2];
        long[] unit = new long[3], blocks = new long[3];
        for (int j = 0; j < n.length; j++) {
            long[] args = {n[j], k[j], n[j] - k[j]};
            for (int s = 0; s < 3; s++) {
                long m = args[s], u = 1, total = 0;
                while (m > 0) {
                    long q = m / p;
                    int r = (int) (m % p);
                    u = u * fact[r] % mod * ((1 + q % p * p * harmonic[r]) % mod) % mod;
                    total += q;
                    m = q;
                }
                unit[s] = u;
                blocks[s] = total;
            }
            long v = blocks[0] - blocks[1] - blocks[2];  // viz: ask
            long value = 0;
            if (v < 2) {
                long below = unit[1] * unit[2] % mod;
                long u = unit[0] * power(below, p * (p - 1) - 1, mod) % mod;
                u = u * power(fact[size - 1], v, mod) % mod;
                value = u * (v == 0 ? 1 : p) % mod;
            }
            answers[j][0] = value / p;
            answers[j][1] = value % p;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        int t = in.nextInt();
        long[] n = new long[t], k = new long[t];
        for (int i = 0; i < t; i++) {
            n[i] = in.nextLong();
            k[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long[] answer : clockReadings(p, n, k)) out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        System.out.print(out);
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
