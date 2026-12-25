import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;

    static int range(int[] p, int a, int b) {
        a = Math.max(a, 1);
        b = Math.min(b, p.length - 1);
        if (a > b) return 0;
        return (p[b] - p[a - 1] + MOD) % MOD;
    }

    // Tower i (0-indexed) may have any height from lo[i] to hi[i]. Return the count modulo 1000000007.
    static int countTowers(int n, int d, int e, int[] lo, int[] hi) {
        int top = 0;
        for (int h : hi) top = Math.max(top, h);
        int[] cur = new int[top + 1];
        int[] p = new int[top + 1];
        for (int x = lo[0]; x <= hi[0]; x++) cur[x] = 1;
        for (int i = 1; i < n; i++) {
            for (int x = 1; x <= top; x++) p[x] = (p[x - 1] + cur[x]) % MOD;
            int[] nxt = new int[top + 1];
            for (int x = lo[i]; x <= hi[i]; x++) {
                int ways = range(p, x - e, x + e);
                if (d > 0) ways = (ways - range(p, x - d + 1, x + d - 1) + MOD) % MOD;
                nxt[x] = ways;  // viz: fill
            }
            cur = nxt;
        }
        int total = 0;
        for (int x = 1; x <= top; x++) total = (total + cur[x]) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int e = in.nextInt();
        int[] lo = new int[n];
        int[] hi = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(countTowers(n, d, e, lo, hi));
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
