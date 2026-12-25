import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long predict(long[] rule, long[] g, int n) {
        long sum = 0;
        for (int j = 0; j < rule.length; j++) sum = (sum + rule[j] * g[n - 1 - j]) % MOD;
        return sum;
    }

    // Berlekamp-Massey on the first `size` readings; null if it needs more than k weights.
    static long[] shortestRule(long[] g, int size, int k) {
        long[] rule = {}, old = {};
        long oldMiss = 0;
        int oldAt = 0;
        for (int n = 0; n < size; n++) {
            long miss = (predict(rule, g, n) - g[n] + MOD) % MOD;
            if (miss == 0) continue;
            if (rule.length == 0) {
                rule = new long[n + 1];
                oldAt = n;
                oldMiss = miss;
            } else {
                long f = miss * power(oldMiss, MOD - 2) % MOD;
                int shift = n - oldAt;
                long[] fix = new long[Math.max(rule.length, shift + old.length)];
                fix[shift - 1] = f;
                for (int j = 0; j < old.length; j++) fix[shift + j] = (MOD - f) * old[j] % MOD;
                for (int j = 0; j < rule.length; j++) fix[j] = (fix[j] + rule[j]) % MOD;
                if (fix.length > rule.length) {
                    old = rule;
                    oldAt = n;
                    oldMiss = miss;
                }
                rule = fix;
            }
            if (rule.length > k) return null;
        }
        return rule;
    }

    // Works if the first half is clean: {index of the wrong reading (-1: none), its true value}, else null.
    static long[] repair(long[] readings, int k) {
        long[] g = readings.clone(), rule = shortestRule(g, 3 * k, k);
        if (rule == null || (rule.length > 0 && rule[rule.length - 1] == 0)) return null;
        long[] found = {-1, 0};
        for (int n = 3 * k; n < 6 * k; n++) {
            long expected = predict(rule, g, n);  // viz: hour
            if (expected == g[n]) continue;
            if (found[0] >= 0) return null;
            found[0] = n;
            found[1] = g[n] = expected;
        }
        return found;
    }

    // Return {place, true value}, or {0, 0} if nothing is wrong.
    static long[] findMistake(int k, long[] readings) {
        long[] found = repair(readings, k);
        if (found != null) return new long[] {found[0] + 1, found[1]};
        long[] turned = new long[6 * k];
        for (int i = 0; i < 6 * k; i++) turned[i] = readings[6 * k - 1 - i];
        found = repair(turned, k);
        return new long[] {6 * k - found[0], found[1]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[] readings = new long[6 * k];
        for (int i = 0; i < 6 * k; i++) readings[i] = in.nextLong();
        long[] answer = findMistake(k, readings);
        System.out.println(answer[0] == 0 ? "0" : answer[0] + " " + answer[1]);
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
