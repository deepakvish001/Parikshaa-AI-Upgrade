import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    static long[] value;
    static int[][] times, low;
    static int[] used;

    static int floorOf(int l, int r) {
        int k = 31 - Integer.numberOfLeadingZeros(r - l + 2);
        return Math.min(low[k][l - 1], low[k][r - (1 << k) + 1]);
    }

    static long state(int d, int r) {
        int lo = 0, hi = used[d] - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (times[d][mid] <= r) lo = mid;
            else hi = mid - 1;
        }
        return value[times[d][lo]];
    }

    // queries[i] = {l1, r1, l2, r2}. Return one common length for each query.
    static int[] commonStarts(String keys, int[][] queries) {
        int n = keys.length();
        long base = 500 + new Random().nextInt(Integer.MAX_VALUE - 1000);
        long[] pw = new long[n + 1];
        long[] screen = new long[n + 1];
        value = new long[n + 1];
        int[] height = new int[n + 1];
        used = new int[n + 1];
        pw[0] = 1;
        int top = 0;
        for (int t = 1; t <= n; t++) {
            pw[t] = mulmod(pw[t - 1], base);
            char key = keys.charAt(t - 1);
            if (key != '-') {
                screen[top + 1] = (mulmod(screen[top], base) + key) % MODP;
                top++;
            } else if (top > 0) {
                top--;
            }
            height[t] = top;
            value[t] = screen[top];
            used[top]++;
        }
        used[0]++;
        times = new int[n + 1][];
        for (int d = 0; d <= n; d++) {
            times[d] = new int[used[d]];
            used[d] = 0;
        }
        for (int t = 0; t <= n; t++) times[height[t]][used[height[t]]++] = t;
        int levels = 32 - Integer.numberOfLeadingZeros(n + 1);
        low = new int[levels][];
        low[0] = height;
        for (int k = 1; k < levels; k++) {
            int step = 1 << (k - 1);
            low[k] = new int[low[k - 1].length - step];
            for (int i = 0; i < low[k].length; i++) low[k][i] = Math.min(low[k - 1][i], low[k - 1][i + step]);
        }
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int r1 = queries[i][1], r2 = queries[i][3];
            int m1 = floorOf(queries[i][0], r1), m2 = floorOf(queries[i][2], r2);  // viz: cut
            long base1 = state(m1, r1), base2 = state(m2, r2);
            int lo = 0, hi = Math.min(height[r1] - m1, height[r2] - m2);
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                long a = (state(m1 + mid, r1) + MODP - mulmod(base1, pw[mid])) % MODP;
                long b = (state(m2 + mid, r2) + MODP - mulmod(base2, pw[mid])) % MODP;
                if (a == b) lo = mid;
                else hi = mid - 1;
            }
            res[i] = lo;  // viz: found
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String keys = in.next();
        int[][] queries = new int[q][4];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 4; j++) queries[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : commonStarts(keys, queries)) out.append(v).append('\n');
        System.out.print(out);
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
