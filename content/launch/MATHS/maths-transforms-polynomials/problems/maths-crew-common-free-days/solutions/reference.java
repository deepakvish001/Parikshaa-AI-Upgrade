import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    // Return the m + 1 counts modulo 998244353.
    static long[] crewCounts(int m, int k, int[] free, int[] senior) {
        int n = free.length, size = 1 << m;
        int[] all = new int[size], jun = new int[size];
        for (int i = 0; i < n; i++) {
            all[free[i]]++;
            if (senior[i] == 0) jun[free[i]]++;
        }
        for (int b = 0; b < m; b++)
            for (int s = 0; s < size; s++)
                if ((s >> b & 1) == 0) {
                    all[s] += all[s | 1 << b];
                    jun[s] += jun[s | 1 << b];
                }
        long[] choose = new long[n + 1], inv = new long[n + 2], g = new long[size], res = new long[m + 1];
        choose[k] = 1;
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = MOD - (MOD / i) * inv[(int) (MOD % i)] % MOD;
        for (int c = k + 1; c <= n; c++) choose[c] = choose[c - 1] * c % MOD * inv[c - k] % MOD;
        for (int s = 0; s < size; s++) g[s] = (choose[all[s]] - choose[jun[s]] + MOD) % MOD;
        for (int b = 0; b < m; b++)
            for (int s = 0; s < size; s++)
                if ((s >> b & 1) == 0) g[s] = (g[s] - g[s | 1 << b] + MOD) % MOD;
        for (int days = 0; days < size; days++) {
            int d = Integer.bitCount(days);
            res[d] = (res[d] + g[days]) % MOD;  // viz: day
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), k = in.nextInt();
        int[] free = new int[n], senior = new int[n];
        for (int i = 0; i < n; i++) free[i] = in.nextInt();
        for (int i = 0; i < n; i++) senior[i] = in.nextInt();
        long[] res = crewCounts(m, k, free, senior);
        StringBuilder out = new StringBuilder();
        for (int d = 0; d <= m; d++) out.append(d > 0 ? " " : "").append(res[d]);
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
