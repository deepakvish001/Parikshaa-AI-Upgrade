import java.io.*;
import java.util.*;

public class Main {
    static long phiOf(long n) {
        long result = n;
        for (long p = 2; p * p <= n; p++) {
            if (n % p != 0) continue;
            result -= result / p;
            while (n % p == 0) n /= p;
        }
        if (n > 1) result -= result / n;
        return result;
    }

    static long powMod(long b, long e, long mod) {
        long r = 1 % mod;
        b %= mod;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    }

    static long almanacValue(long m, String[] tokens) {
        java.util.List<Long> chain = new java.util.ArrayList<>();
        chain.add(m);
        while (chain.get(chain.size() - 1) > 1) chain.add(phiOf(chain.get(chain.size() - 1)));
        int levels = chain.size();
        long[] mods = new long[levels];
        for (int i = 0; i < levels; i++) mods[i] = chain.get(i);
        int[] caps = new int[tokens.length];
        long[][] rows = new long[tokens.length][];
        int top = 0;
        for (String token : tokens) {
            int cap;
            long[] row = new long[levels];
            if (token.equals("+") || token.equals("*") || token.equals("^")) {
                int cy = caps[top - 1], cx = caps[top - 2];
                long[] ry = rows[top - 1], rx = rows[top - 2];
                top -= 2;
                if (token.equals("+")) {
                    cap = cx + cy;
                    for (int i = 0; i < levels; i++) row[i] = (rx[i] + ry[i]) % mods[i];
                } else if (token.equals("*")) {
                    cap = cx * cy;
                    for (int i = 0; i < levels; i++) row[i] = rx[i] * ry[i] % mods[i];
                } else {
                    cap = 1;
                    for (int j = 0; j < cy && cx > 1 && cap < 64; j++) cap *= cx;
                    for (int i = 0; i < levels; i++) {
                        if (mods[i] == 1) row[i] = 0;
                        else if (cy < 64) row[i] = powMod(rx[i], cy, mods[i]);
                        else row[i] = powMod(rx[i], ry[i + 1] + mods[i + 1], mods[i]);
                    }
                }
            } else {
                long number = Long.parseLong(token);
                cap = (int) Math.min(number, 64L);
                for (int i = 0; i < levels; i++) row[i] = number % mods[i];
            }
            caps[top] = Math.min(cap, 64);
            rows[top++] = row;  // viz: push
        }
        return rows[0][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong();
        int n = in.nextInt();
        String[] tokens = new String[n];
        for (int i = 0; i < n; i++) tokens[i] = in.next();
        System.out.println(almanacValue(m, tokens));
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
