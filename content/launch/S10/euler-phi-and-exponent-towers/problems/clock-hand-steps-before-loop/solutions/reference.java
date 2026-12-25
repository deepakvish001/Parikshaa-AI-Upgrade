import java.io.*;
import java.util.*;

public class Main {
    // Return the total number of once-only marks over the clocks a = 0 .. m-1.
    static long leadTotal(long m) {
        long[] primes = new long[50];
        int[] powers = new int[50];
        int count = 0;
        long rest = m;
        for (long p = 2; p * p <= rest; p += (p == 2 ? 1 : 2)) {
            if (rest % p != 0) continue;
            int e = 0;
            while (rest % p == 0) {
                rest /= p;
                e++;
            }
            primes[count] = p;
            powers[count++] = e;
        }
        if (rest > 1) {
            primes[count] = rest;
            powers[count++] = 1;
        }
        long total = 0;
        for (int t = 0; t <= 40; t++) {
            long good = 1;
            for (int j = 0; j < count; j++) {
                long p = primes[j], power = 1;
                int e = powers[j];
                for (int i = 0; i < e; i++) power *= p;
                long units = power - power / p;
                if (t == 0) {
                    good *= units;
                } else {
                    long step = 1;
                    for (int i = 0; i < (e + t - 1) / t; i++) step *= p;
                    good *= units + power / step;
                }
            }
            total += m - good;  // viz: round
            if (good == m) break;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) System.out.println(leadTotal(in.nextLong()));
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
