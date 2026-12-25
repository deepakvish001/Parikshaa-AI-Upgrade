import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1000000007L;

    static long power_of(long b, long e) {
        long r = 1;
        for (b %= P; e > 0; e >>= 1, b = b * b % P)
            if ((e & 1) == 1) r = r * b % P;
        return r;
    }

    static long upto(long n, int d, long[] value, long[] after, long[] inverse) {
        if (n <= d) return value[(int) n];
        after[d] = 1;
        for (int i = d; i > 0; i--) after[i - 1] = after[i] * (n - i) % P;
        long before = 1, total = 0;
        for (int i = 0; i <= d; i++) {
            long term = value[i] * before % P * after[i] % P * inverse[i] % P * inverse[d - i] % P;
            total = (total + (((d - i) & 1) == 1 ? P - term : term)) % P;
            before = before * (n - i) % P;
        }
        return total;
    }

    // c holds the k highest allowed notes. Return the sum modulo 1000000007.
    static long loudestTotal(int k, long[] c) {
        java.util.Arrays.sort(c);
        long[] prefix = new long[k + 1];
        prefix[0] = 1;
        for (int i = 0; i < k; i++) prefix[i + 1] = prefix[i] * c[i] % P;
        int size = k + 2;
        long factorial = 1;
        for (int i = 2; i < size; i++) factorial = factorial * i % P;
        long[] inverse = new long[size], power = new long[size], value = new long[size], after = new long[size];
        inverse[size - 1] = power_of(factorial, P - 2);
        for (int i = size - 1; i > 0; i--) inverse[i - 1] = inverse[i] * i % P;
        java.util.Arrays.fill(power, 1);
        long rest = 0;
        for (int e = 1; e <= k; e++) {
            for (int i = 0; i < size; i++) power[i] = power[i] * i % P;
            long running = 0;
            for (int i = 0; i <= e + 1; i++) {
                running = (running + power[i]) % P;  // viz: sum
                value[i] = running;
            }
            int j = k - e;
            long low = j > 0 ? c[j - 1] - 1 : 0, high = c[j] - 1;
            if (high <= low) continue;
            long top = upto(high, e + 1, value, after, inverse);
            long bottom = upto(low, e + 1, value, after, inverse);
            rest = (rest + prefix[j] * ((top - bottom + P) % P)) % P;  // viz: add
        }
        return (c[k - 1] * prefix[k] - rest + P) % P;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[] c = new long[k];
        for (int i = 0; i < k; i++) c[i] = in.nextLong();
        System.out.println(loudestTotal(k, c));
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
