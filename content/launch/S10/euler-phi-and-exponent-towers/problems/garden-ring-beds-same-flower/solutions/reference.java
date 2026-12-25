import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e, long m) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % m;
            b = b * b % m;
            e >>= 1;
        }
        return r;
    }

    static long common(long a, long b) {
        while (b != 0) {
            long c = a % b;
            a = b;
            b = c;
        }
        return a;
    }

    // rules[i] is the number of day i+1. Return the number of groups after each day.
    static long[] groupCounts(int p, int k, int[] rules) {
        long m = 1;
        for (int i = 0; i < k; i++) m *= p;
        long phi = m / p * (p - 1);
        long[] primes = new long[40];
        int count = 0;
        long rest = phi;
        for (long d = 2; d * d <= rest; d++) {
            if (rest % d == 0) {
                primes[count++] = d;
                while (rest % d == 0) rest /= d;
            }
        }
        if (rest > 1) primes[count++] = rest;

        long L = 1, groups = m;
        long[] answers = new long[rules.length];
        for (int day = 0; day < rules.length; day++) {
            int a = rules[day];
            if (power(a, L, m) != 1) {
                long order = phi;
                for (int i = 0; i < count; i++)
                    while (order % primes[i] == 0 && power(a, order / primes[i], m) == 1) order /= primes[i];
                L = L / common(L, order) * order;

                groups = 1;
                long pj = 1;
                for (int j = 1; j <= k; j++) {
                    pj *= p;
                    long image = L / common(L, m / pj);
                    groups += (pj - pj / p) / image;  // viz: class
                }
            }
            answers[day] = groups;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt(), k = in.nextInt(), n = in.nextInt();
        int[] rules = new int[n];
        for (int i = 0; i < n; i++) rules[i] = in.nextInt();
        long[] answers = groupCounts(p, k, rules);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(answers[i]);
        }
        System.out.println(out);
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
