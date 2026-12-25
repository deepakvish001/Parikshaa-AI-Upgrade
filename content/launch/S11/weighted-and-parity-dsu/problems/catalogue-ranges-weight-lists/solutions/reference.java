import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int[] parent;
    static long[] shift;
    static long sum;
    static int find(int x) {
        sum = 0;
        while (parent[x] != x) { sum += shift[x]; x = parent[x]; }
        return x;
    }
    static long inverseOf(long x) {
        long r = 1, e = MOD - 2;
        x %= MOD;
        for (; e > 0; e >>= 1, x = x * x % MOD)
            if ((e & 1) == 1) r = r * x % MOD;
        return r;
    }

    // lo[i], hi[i] for coins 1..n (index 0 unused); reports holds {a, b, d}. Return one number per report, -1 if thrown away.
    static long[] weightLists(long[] lo, long[] hi, int[][] reports) {
        int n = lo.length - 1;
        parent = new int[n + 1];
        shift = new long[n + 1];
        int[] size = new int[n + 1];
        for (int i = 0; i <= n; i++) { parent[i] = i; size[i] = 1; }
        long[] low = lo.clone(), high = hi.clone(), out = new long[reports.length];
        long total = 1;
        for (int i = 1; i <= n; i++) total = total * ((hi[i] - lo[i] + 1) % MOD) % MOD;
        for (int t = 0; t < reports.length; t++) {
            int ra = find(reports[t][0]);
            long pa = sum;
            int rb = find(reports[t][1]);
            long pb = sum;
            if (ra == rb) {
                out[t] = pb - pa == reports[t][2] ? total : -1;  // viz: same
                continue;
            }
            long w = pa + reports[t][2] - pb;
            long left = Math.max(low[ra], low[rb] - w);
            long right = Math.min(high[ra], high[rb] - w);
            if (left > right) {
                out[t] = -1;  // viz: empty
                continue;
            }
            total = total * ((right - left + 1) % MOD) % MOD * inverseOf(high[ra] - low[ra] + 1) % MOD;
            total = total * inverseOf(high[rb] - low[rb] + 1) % MOD;
            if (size[ra] < size[rb]) {
                int s = ra; ra = rb; rb = s;
                left += w;
                right += w;
                w = -w;
            }
            parent[rb] = ra;
            shift[rb] = w;
            size[ra] += size[rb];
            low[ra] = left;
            high[ra] = right;
            out[t] = total;  // viz: join
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] lo = new long[n + 1], hi = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            lo[i] = in.nextLong();
            hi[i] = in.nextLong();
        }
        int[][] reports = new int[q][3];
        for (int[] r : reports)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long x : weightLists(lo, hi, reports)) {
            if (x < 0) text.append("NO\n");
            else text.append(x).append('\n');
        }
        System.out.print(text);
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
