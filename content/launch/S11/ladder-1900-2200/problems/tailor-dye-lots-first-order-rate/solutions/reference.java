import java.io.*;
import java.util.*;

public class Main {
    static long[][] slopes = new long[17][], cuts = new long[17][];
    static int[][] from, to, pointer;
    static void build(int k, int node, long[] a, long[] b) {
        int width = 1 << k, start = node * width;
        long[][] lines = new long[width][];
        for (int i = 0; i < width; i++) lines[i] = new long[] {a[start + i], b[start + i]};
        Arrays.sort(lines, (x, y) -> x[0] != y[0] ? Long.compare(y[0], x[0]) : Long.compare(x[1], y[1]));
        int size = start;
        for (long[] l : lines) {
            if (size > start && slopes[k][size - 1] == l[0]) continue;
            while (size - start > 1) {
                long a1 = slopes[k][size - 2], b1 = cuts[k][size - 2], a2 = slopes[k][size - 1], b2 = cuts[k][size - 1];
                if ((l[1] - b1) * (a1 - a2) <= (b2 - b1) * (a1 - l[0])) size--;
                else break;
            }
            slopes[k][size] = l[0];
            cuts[k][size] = l[1];
            size++;
        }
        to[k][node] = size;
        pointer[k][node] = start;
    }
    static long minDyeCost(int n, int K, int F, int[] m, int[] r) {
        to = new int[17][];
        pointer = new int[17][];
        for (int k = 0; k < 17; k++) {
            slopes[k] = new long[n];
            cuts[k] = new long[n];
            to[k] = new int[(n >> k) + 1];
            pointer[k] = new int[(n >> k) + 1];
        }
        long[] a = new long[n], b = new long[n], dp = new long[n + 1];
        long total = 0;
        for (int i = 1; i <= n; i++) {
            int j = i - 1;
            a[j] = r[j];
            b[j] = dp[j] - (long) r[j] * total;
            for (int k = 0; k < 17 && i % (1 << k) == 0; k++) build(k, (i >> k) - 1, a, b);
            total += m[j];
            int lo = Math.max(0, i - K);
            long best = 1000000000000000000L;
            while (lo < i) {
                int k = 0;
                while (k + 1 < 17 && lo % (2 << k) == 0 && lo + (2 << k) <= i) k++;
                int node = lo >> k;
                int p = pointer[k][node];
                while (p + 1 < to[k][node] && slopes[k][p + 1] * total + cuts[k][p + 1] <= slopes[k][p] * total + cuts[k][p]) p++;
                pointer[k][node] = p;
                best = Math.min(best, slopes[k][p] * total + cuts[k][p]);
                lo += 1 << k;
            }
            dp[i] = best + F;  // viz: lot
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), F = in.nextInt();
        int[] m = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            m[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(minDyeCost(n, K, F, m, r));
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
