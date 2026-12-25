import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1, BASE = 131542391;

    static long mulm(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long r = (lo & MOD) + ((lo >>> 61) | (hi << 3));
        return r >= MOD ? r - MOD : r;
    }

    static long powm(long e) {
        long r = 1, b = BASE;
        for (; e > 0; e >>= 1, b = mulm(b, b))
            if ((e & 1) == 1) r = mulm(r, b);
        return r;
    }

    static int[] left, right;
    static long[] size, value, power;
    static long[][] pre;

    static long prefix(int v, long k) {
        long h = 0;
        while (pre[v] == null) {
            int a = left[v];
            if (k <= size[a]) v = a;
            else {
                h = (mulm(h, power[a]) + value[a]) % MOD;
                k -= size[a];
                v = right[v];
            }
        }
        return (mulm(h, powm(k)) + pre[v][(int) k]) % MOD;
    }

    // words[v] is null for a glued plate v (1-based), made of a[v] and b[v]
    static long[] firstDifferences(String[] words, int[] a, int[] b, int[][] asks) {
        int m = words.length - 1;
        left = a;
        right = b;
        size = new long[m + 1];
        value = new long[m + 1];
        power = new long[m + 1];
        pre = new long[m + 1][];
        for (int v = 1; v <= m; v++) {
            if (words[v] != null) {
                pre[v] = new long[words[v].length() + 1];
                for (int i = 0; i < words[v].length(); i++) pre[v][i + 1] = (mulm(pre[v][i], BASE) + words[v].charAt(i)) % MOD;
                size[v] = words[v].length();
                value[v] = pre[v][words[v].length()];
                power[v] = powm(size[v]);
            } else {
                size[v] = size[a[v]] + size[b[v]];
                value[v] = (mulm(value[a[v]], power[b[v]]) + value[b[v]]) % MOD;
                power[v] = mulm(power[a[v]], power[b[v]]);
            }
        }
        long[] out = new long[asks.length];
        for (int i = 0; i < asks.length; i++) {
            int x = asks[i][0], y = asks[i][1];
            long shorter = Math.min(size[x], size[y]);
            if (size[x] == size[y] && value[x] == value[y]) continue;
            long lo = 0, hi = shorter;
            while (lo < hi) {
                long mid = (lo + hi + 1) / 2;
                if (prefix(x, mid) == prefix(y, mid)) {  // viz: probe
                    lo = mid;
                } else {
                    hi = mid - 1;
                }
            }
            out[i] = lo + 1;  // viz: answer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        String[] words = new String[m + 1];
        int[] a = new int[m + 1], b = new int[m + 1];
        for (int v = 1; v <= m; v++) {
            if (in.next().equals("C")) words[v] = in.next();
            else {
                a[v] = in.nextInt();
                b[v] = in.nextInt();
            }
        }
        int[][] asks = new int[q][2];
        for (int[] ask : asks) {
            ask[0] = in.nextInt();
            ask[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long d : firstDifferences(words, a, b, asks)) sb.append(d).append('\n');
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
