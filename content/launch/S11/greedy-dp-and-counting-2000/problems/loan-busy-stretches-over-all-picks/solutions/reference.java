import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact, inv;
    static long choose(int m, int k) {
        return m >= k ? fact[m] * inv[k] % MOD * inv[m - k] % MOD : 0;
    }

    // Loan i is open on days l[i]..r[i]. Return the sum modulo 1000000007.
    static long totalStretches(int n, int k, int[] l, int[] r) {
        fact = new long[n + 1];
        inv = new long[n + 1];
        long[] rec = new long[n + 1];
        fact[0] = inv[0] = 1;
        fact[1] = inv[1] = rec[1] = 1;
        for (int i = 2; i <= n; i++) {
            rec[i] = MOD - (MOD / i) * rec[(int) (MOD % i)] % MOD;
            fact[i] = fact[i - 1] * i % MOD;
            inv[i] = inv[i - 1] * rec[i] % MOD;
        }
        Arrays.sort(l);
        Arrays.sort(r);
        long total = 0;
        int gone = 0;
        for (int i = 0, j = 0; i < n; i = j) {
            int day = l[i];
            while (j < n && l[j] == day) j++;
            while (gone < n && r[gone] < day - 1) gone++;
            int before = i - gone;  // viz: cover
            total = (total + choose(n - before, k) - choose(n - before - (j - i), k) + MOD) % MOD;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(totalStretches(n, k, l, r));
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
