import java.io.*;
import java.util.*;

public class Main {
    static long[][] band(long[] a, long[] b, long[] r, int ka, int kb) {
        long[][] d = new long[2][a.length];
        for (int i = 0; i < a.length; i++) {
            long v = ka * a[i] + kb * b[i];
            d[0][i] = v - r[i];
            d[1][i] = v + r[i];
        }
        return d;
    }

    static int lower(long[] sorted, long v) {
        int low = 0, high = sorted.length;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (sorted[mid] < v) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static long oneWay(long[][] d) {
        long[] ends = d[1].clone();
        Arrays.sort(ends);
        long total = 0;
        for (long v : d[0]) total += lower(ends, v);
        return total;
    }

    static long twoWays(long[][] first, long[][] second) {
        int n = first[0].length;
        long[] keys = second[1].clone();
        Arrays.sort(keys);
        long[][] byEnd = new long[n][], byStart = new long[n][];
        for (int i = 0; i < n; i++) {
            byEnd[i] = new long[] {first[1][i], second[1][i]};
            byStart[i] = new long[] {first[0][i], second[0][i]};
        }
        Arrays.sort(byEnd, (x, y) -> Long.compare(x[0], y[0]));
        Arrays.sort(byStart, (x, y) -> Long.compare(x[0], y[0]));
        int[] tree = new int[n + 1];
        long total = 0;
        int at = 0;
        for (long[] s : byStart) {
            while (at < n && byEnd[at][0] < s[0]) {
                for (int i = lower(keys, byEnd[at][1]) + 1; i <= n; i += i & -i) tree[i]++;
                at++;
            }
            for (int i = lower(keys, s[1]); i > 0; i &= i - 1) total += tree[i];
        }
        return total;
    }

    static long sharingPairs(long[] a, long[] b, long[] r) {
        long n = a.length;
        long[][] east = band(a, b, r, 1, 0), north = band(a, b, r, 0, 1), diagonal = band(a, b, r, 1, 1), west = band(a, b, r, -1, 0);
        long apart = 0;
        for (long[][] d : new long[][][] {east, diagonal, north}) apart += oneWay(d);  // viz: one
        apart -= twoWays(east, diagonal);  // viz: two
        apart -= twoWays(diagonal, north);
        apart -= twoWays(north, west);
        return n * (n - 1) / 2 - apart;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], b = new long[n], r = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(sharingPairs(a, b, r));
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
