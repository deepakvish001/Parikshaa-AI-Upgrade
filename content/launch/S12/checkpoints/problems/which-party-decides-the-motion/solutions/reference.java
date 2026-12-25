import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long[] decideChances(int t, int[] w, int[] c) {
        long share = power(100, MOD - 2);
        int n = w.length, sure = 0, total = 0, top = 0;
        for (int i = 0; i < n; i++) {
            total += w[i];
            if (c[i] == 100) sure += w[i];
        }
        long[] table = new long[total + 1];
        table[0] = 1;
        for (int i = 0; i < n; i++) {
            if (c[i] == 100) continue;
            long yes = c[i] * share % MOD, no = (1 - yes + MOD) % MOD;
            top += w[i];
            for (int s = top; s >= 0; s--) table[s] = (table[s] * no + (s >= w[i] ? table[s - w[i]] * yes : 0)) % MOD;
        }
        int gap = t - sure;
        long[] out = new long[n];
        long[] rest = new long[total + 1];
        for (int i = 0; i < n; i++) {
            long sum = 0;
            if (c[i] == 100) {
                for (int s = Math.max(gap, 0); s < gap + w[i] && s <= total; s++) sum = (sum + table[s]) % MOD;
            } else {
                long yes = c[i] * share % MOD, back = power((1 - yes + MOD) % MOD, MOD - 2);
                for (int s = 0; s < gap; s++) {
                    long old = table[s] - (s >= w[i] ? yes * rest[s - w[i]] % MOD : 0);
                    rest[s] = (old + MOD) % MOD * back % MOD;
                    if (s >= gap - w[i]) sum = (sum + rest[s]) % MOD;
                }
            }
            out[i] = sum;  // viz: party
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), t = in.nextInt();
        int[] w = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        StringBuilder line = new StringBuilder();
        for (long v : decideChances(t, w, c)) line.append(v).append(' ');
        System.out.println(line.toString().trim());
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
