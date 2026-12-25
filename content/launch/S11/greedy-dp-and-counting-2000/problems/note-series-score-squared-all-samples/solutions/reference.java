import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return the sum of the squared scores over all samples, modulo 1000000007.
    static long totalScore(int k, int[] s) {
        int n = s.length;
        long[] fact = new long[n + 2], inv = new long[n + 2], rec = new long[n + 2];
        fact[0] = fact[1] = inv[0] = inv[1] = rec[1] = 1;
        for (int i = 2; i <= n; i++) {
            rec[i] = MOD - (MOD / i) * rec[(int) (MOD % i)] % MOD;
            fact[i] = fact[i - 1] * i % MOD;
            inv[i] = inv[i - 1] * rec[i] % MOD;
        }
        long[] choose = new long[n + 1];
        for (int m = k; m <= n; m++) choose[m] = fact[m] * inv[k] % MOD * inv[m - k] % MOD;
        Arrays.sort(s);
        long[] many = new long[n + 1];
        for (int i = 0, j = 0; i < n; i = j) {
            while (j < n && s[j] == s[i]) j++;
            many[j - i]++;
        }
        List<Integer> kinds = new ArrayList<>();
        for (int c = 1; c <= n; c++)
            if (many[c] > 0) kinds.add(c);
        long every = choose[n], total = 0;
        for (int f : kinds) {
            total = (total + many[f] * ((every - choose[n - f] + MOD) % MOD)) % MOD;  // viz: single
            for (int g : kinds) {
                long pairs = many[f] * many[g] - (f == g ? many[f] : 0);
                if (pairs == 0 || f + g > n) continue;
                long both = (every - choose[n - f] - choose[n - g] + choose[n - f - g] + 2 * MOD) % MOD;
                total = (total + pairs % MOD * both) % MOD;
            }
            total %= MOD;  // viz: pairs
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(totalScore(k, s));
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
