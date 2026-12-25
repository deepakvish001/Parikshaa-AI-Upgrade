import java.io.*;
import java.util.*;

public class Main {
    static long goodSteps(long n, long limit, long m) {
        long[] primes = new long[64];
        long[] divisors = new long[20000];
        int count = 0, size = 1;
        divisors[0] = 1;
        long rest = n;
        for (long p = 2; rest > 1; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            primes[count++] = p;
            int base = size;
            long power = 1;
            while (rest % p == 0) {
                rest /= p;
                power *= p;
                for (int i = 0; i < base; i++) divisors[size++] = divisors[i] * power;
            }
        }
        java.util.Arrays.sort(divisors, 0, size);
        long[] exact = new long[size];
        for (int i = 0; i < size; i++) exact[i] = limit / divisors[i];
        for (int k = 0; k < count; k++) {
            long p = primes[k];
            for (int i = 0; i < size; i++) {
                long d = divisors[i];
                if (n / d % p == 0) {
                    int j = java.util.Arrays.binarySearch(divisors, 0, size, d * p);
                    exact[i] -= exact[j];  // viz: take
                }
            }
        }
        long total = 0;
        for (int i = 0; i < size; i++)
            if (n / divisors[i] >= m) total += exact[i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long limit = in.nextLong();
        long m = in.nextLong();
        System.out.println(goodSteps(n, limit, m));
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
