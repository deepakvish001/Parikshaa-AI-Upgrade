import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static int countRows(int n, int w, int t, int k) {
        int full = (1 << (w - 1)) - 1;
        long[] cnt = new long[full + 1];
        cnt[0] = 1;
        for (int tree = 1; tree <= n; tree++) {
            int need = tree >= w ? t : 0;
            long[] after = new long[full + 1];
            for (int mask = 0; mask <= full; mask++) {
                long ways = cnt[mask];
                if (ways == 0) continue;
                int seen = Integer.bitCount(mask);
                if (seen + 1 >= need) {
                    int to = (mask << 1 | 1) & full;
                    after[to] = (after[to] + ways * (k - seen)) % MOD;
                }
                if (seen < need) continue;
                for (int p = 0; p < w - 1; p++) {
                    if ((mask >> p & 1) == 0) continue;
                    int to = ((mask ^ (1 << p)) << 1 | 1) & full;
                    after[to] = (after[to] + ways) % MOD;
                }
            }
            cnt = after;  // viz: tree
        }
        long answer = 0;
        for (long ways : cnt) answer += ways;
        return (int) (answer % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), t = in.nextInt(), k = in.nextInt();
        System.out.println(countRows(n, w, t, k));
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
