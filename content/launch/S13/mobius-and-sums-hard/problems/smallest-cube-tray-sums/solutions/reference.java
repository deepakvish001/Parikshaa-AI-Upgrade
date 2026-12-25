import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007;

    static int[] primes;
    static int many;
    static long total;

    // 1 + 2 + ... + x
    static long triangle(long x) {
        long a = x % 2 == 0 ? x / 2 : x;
        long b = x % 2 == 0 ? x + 1 : (x + 1) / 2;
        return a % MOD * (b % MOD) % MOD;
    }

    // rest = n / k and h = h(k); primes from index first on may still be used
    static void walk(long rest, long h, int first) {
        total = (total + h * triangle(rest)) % MOD;  // viz: visit
        for (int i = first; i < many; i++) {
            long p = primes[i], left = rest / (p * p);
            if (left == 0) break;
            long side = p;
            for (int e = 2; left > 0; e++, left /= p) {
                if (e % 3 == 1) {
                    side *= p;
                    continue;
                }
                walk(left, h * (side % MOD) % MOD * (1 - p + MOD) % MOD, i + 1);
            }
        }
    }

    // Return the sum of the smallest sides for the teams 1..n, modulo MOD.
    static long sumOfSides(long n) {
        long root = (long) Math.sqrt((double) n);
        while (root * root > n) root--;
        while ((root + 1) * (root + 1) <= n) root++;
        int top = (int) root;
        boolean[] composite = new boolean[top + 1];
        primes = new int[top + 1];
        many = 0;
        for (int p = 2; p <= top; p++) {
            if (composite[p]) continue;
            primes[many++] = p;
            for (long j = (long) p * p; j <= top; j += p) composite[(int) j] = true;
        }
        total = 0;
        walk(n, 1, 0);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(sumOfSides(in.nextLong()));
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
