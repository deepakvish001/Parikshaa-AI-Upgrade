import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    static long[] h, pw;

    static long get(int from, int len) {
        long v = h[from + len] - mulmod(h[from], pw[len]);
        return v < 0 ? v + MODP : v;
    }

    // queries[i] = {a, b, m}. Return one answer for each query.
    static int[] missedLetter(String page, int[][] queries) {
        int n = page.length();
        long base = 500 + new Random().nextInt(Integer.MAX_VALUE - 1000);
        h = new long[n + 1];
        pw = new long[n + 1];
        pw[0] = 1;
        for (int i = 0; i < n; i++) {
            h[i + 1] = (mulmod(h[i], base) + page.charAt(i)) % MODP;
            pw[i + 1] = mulmod(pw[i], base);
        }
        int[] res = new int[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int x = queries[k][0] - 1, y = queries[k][1] - 1, m = queries[k][2];
            int lo = 0, hi = m;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if (get(x, mid) == get(y, mid)) lo = mid;
                else hi = mid - 1;
            }
            int p = lo;  // viz: front
            lo = 0;
            hi = m;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if (get(x + m + 1 - mid, mid) == get(y + m - mid, mid)) lo = mid;
                else hi = mid - 1;
            }
            int t = lo;  // viz: back
            res[k] = Math.max(0, p + t - m + 1);  // viz: count
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String page = in.next();
        int[][] queries = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : missedLetter(page, queries)) out.append(v).append('\n');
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
