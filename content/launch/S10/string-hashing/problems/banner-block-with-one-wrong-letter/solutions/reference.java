import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1;
    static long[] H, PW;

    static long mulm(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long r = (lo & MOD) + ((lo >>> 61) | (hi << 3));
        return r >= MOD ? r - MOD : r;
    }

    static boolean same(int a, int b, int k) {
        long x = (H[a + k] + MOD - mulm(H[a], PW[k])) % MOD;
        long y = (H[b + k] + MOD - mulm(H[b], PW[k])) % MOD;
        return x == y;
    }

    static boolean fits(char[] s, int lo, int m, int d) {
        int rest = m - d;
        if (same(lo, lo + d, rest)) return true;
        int a = 0, b = rest;
        while (a < b) {
            int mid = (a + b + 1) / 2;
            if (same(lo, lo + d, mid)) a = mid;
            else b = mid - 1;
        }
        for (int p : new int[] {a, a + d}) {
            if (p >= m) continue;
            if (p >= d && p + d < m && s[lo + p - d] != s[lo + p + d]) continue;
            int[] from = {0, Math.max(p - d + 1, 0), p + 1};
            int[] to = {Math.min(p - d, rest), Math.min(p, rest), rest};
            boolean good = true;
            for (int i = 0; i < 3; i++)
                if (to[i] > from[i] && !same(lo + from[i], lo + from[i] + d, to[i] - from[i])) good = false;
            if (good) return true;
        }
        return false;
    }

    static int[] smallestBlocks(String text, int[][] orders) {
        char[] s = text.toCharArray();
        H = new long[s.length + 1];
        PW = new long[s.length + 1];
        PW[0] = 1;
        for (int i = 0; i < s.length; i++) {
            H[i + 1] = (mulm(H[i], 131542391) + s[i]) % MOD;
            PW[i + 1] = mulm(PW[i], 131542391);
        }
        int[] out = new int[orders.length];
        for (int k = 0; k < orders.length; k++) {
            int l = orders[k][0], m = orders[k][1] - l + 1;
            ArrayList<Integer> low = new ArrayList<>(), high = new ArrayList<>();
            for (int d = 1; (long) d * d <= m; d++) {
                if (m % d != 0) continue;
                low.add(d);
                if (d * d != m) high.add(m / d);
            }
            for (int i = high.size() - 1; i >= 0; i--) low.add(high.get(i));
            for (int d : low) {  // viz: try
                if (d == m || fits(s, l - 1, m, d)) {
                    out[k] = d;  // viz: found
                    break;
                }
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int q = in.nextInt();
        String s = in.next();
        int[][] orders = new int[q][2];
        for (int[] o : orders) {
            o[0] = in.nextInt();
            o[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int d : smallestBlocks(s, orders)) sb.append(d).append('\n');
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
