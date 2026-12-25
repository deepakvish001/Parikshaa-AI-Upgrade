import java.io.*;
import java.util.*;

public class Main {
    static final int M = 998244353;

    static void subsetSums(long[] v, int sign) {
        for (int h = 1; h < v.length; h *= 2)
            for (int s = 0; s < v.length; s += 2 * h)
                for (int j = s; j < s + h; j++) v[j + h] += sign * v[j];
    }

    // a[t], b[u] are the stall counts. Return the 2^k totals modulo 998244353.
    static int[] fairSplit(int k, int d, int[] a, int[] b) {
        int size = 1 << k;
        int[] bits = new int[size];
        for (int s = 1; s < size; s++) bits[s] = bits[s >> 1] + (s & 1);
        long[][] f = new long[k + 1][size], g = new long[k + 1][size], total = new long[k + 1][size];
        for (int s = 0; s < size; s++) {
            f[bits[s]][s] = a[s];
            g[bits[s]][s] = b[s];
        }
        for (int r = 0; r <= k; r++) {
            subsetSums(f[r], 1);
            subsetSums(g[r], 1);
        }
        for (int i = 0; i <= k; i++)
            for (int j = 0; i + j <= k; j++)
                if (Math.abs(i - j) <= d)
                    for (int s = 0; s < size; s++) total[i + j][s] += f[i][s] * g[j][s];  // viz: pair
        int[] result = new int[size];
        for (int r = 0; r <= k; r++) {
            subsetSums(total[r], -1);
            for (int s = 0; s < size; s++)
                if (bits[s] == r) result[s] = (int) (total[r][s] % M);
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), d = in.nextInt();
        int[] a = new int[1 << k], b = new int[1 << k];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        for (int i = 0; i < b.length; i++) b[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : fairSplit(k, d, a, b)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
