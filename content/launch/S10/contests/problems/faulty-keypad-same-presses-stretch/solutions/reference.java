import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1;

    static long mulmod(long x, long y) {
        long hi = Math.multiplyHigh(x, y), lo = x * y;
        long r = (lo & MOD) + ((lo >>> 61) | (hi << 3));
        return r >= MOD ? r - MOD : r;
    }

    // s: the digits. queries: pairs {a, b}, positions start at 1. Return the answers.
    static int[] longestSame(String s, int[][] queries) {
        int n = s.length();
        long base = 1000 + Math.floorMod(System.nanoTime() * 1000003L, MOD - 2000);
        long[] pref = new long[n];
        long[] power = new long[n];
        power[0] = 1;
        for (int i = 0; i + 1 < n; i++) {
            int step = (s.charAt(i + 1) - s.charAt(i) + 10) % 10;
            pref[i + 1] = (mulmod(pref[i], base) + step + 1) % MOD;
            power[i + 1] = mulmod(power[i], base);
        }
        int[] out = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int a = queries[t][0] - 1, b = queries[t][1] - 1;
            int lo = 0, hi = n - 1 - Math.max(a, b);  // viz: ask
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                long x = (pref[a + mid] + MOD - mulmod(pref[a], power[mid])) % MOD;
                long y = (pref[b + mid] + MOD - mulmod(pref[b], power[mid])) % MOD;
                if (x == y) lo = mid;
                else hi = mid - 1;
            }
            out[t] = lo + 1;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int q = in.nextInt();
        String s = in.next();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : longestSame(s, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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
