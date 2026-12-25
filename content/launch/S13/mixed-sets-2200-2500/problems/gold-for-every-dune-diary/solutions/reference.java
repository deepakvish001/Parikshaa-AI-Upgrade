import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // gold[k] is paid for exactly k different dunes, k = 1..n+1 (gold[0] is not used).
    static long diaryGold(int n, int d, long[] gold) {
        d = Math.abs(d);
        if (d > n || (n - d) % 2 == 1) return 0;
        long[] inverse = new long[n + 2], row = new long[n + 1], pre = new long[n + 2], inside = new long[n + 3];
        inverse[1] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[(int) (MOD % i)] % MOD;
        row[0] = 1;
        for (int i = 0; i < n; i++) row[i + 1] = row[i] * (n - i) % MOD * inverse[i + 1] % MOD;
        for (int i = 0; i <= n; i++) pre[i + 1] = pre[i] + row[i];
        int middle = (n + d) / 2;
        long total = 0;
        for (int k = d + 1; k <= n + 1; k++) {
            int period = k + 1, starts = k - d;
            long direct = 0, mirrored = 0;
            for (int i = middle % period - period; i <= n; i += period) {
                if (i >= 0) direct += row[i];
                int lo = Math.max(i + 1, 0), hi = Math.min(i + starts, n);
                if (lo <= hi) mirrored += pre[hi + 1] - pre[lo];
            }
            inside[k + 1] = ((direct % MOD * starts - mirrored) % MOD + MOD) % MOD;  // viz: width
            long exact = inside[k + 1] - 2 * inside[k] + inside[k - 1];
            total = (total + exact * gold[k]) % MOD;
        }
        return (total + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        long[] gold = new long[n + 2];
        for (int k = 1; k <= n + 1; k++) gold[k] = in.nextLong();
        System.out.println(diaryGold(n, d, gold));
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
