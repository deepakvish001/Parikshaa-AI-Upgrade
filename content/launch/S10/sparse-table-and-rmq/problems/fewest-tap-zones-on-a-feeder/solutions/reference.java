import java.io.*;
import java.util.*;

public class Main {
    // queries[j] is {l, r}, 1-based. Return one count per query.
    static int[] fewestZones(int[] a, int d, int[][] queries) {
        int n = a.length, levels = 32 - Integer.numberOfLeadingZeros(n);
        int[][] top = new int[levels][n], bottom = new int[levels][n], jump = new int[levels][n + 1];
        top[0] = a;
        bottom[0] = a;
        for (int k = 1; k < levels; k++)
            for (int i = 0; i + (1 << k) <= n; i++) {
                top[k][i] = Math.max(top[k - 1][i], top[k - 1][i + (1 << (k - 1))]);
                bottom[k][i] = Math.min(bottom[k - 1][i], bottom[k - 1][i + (1 << (k - 1))]);
            }
        for (int i = 0; i < n; i++) {
            int at = i, high = a[i], low = a[i];
            for (int k = levels - 1; k >= 0; k--) {
                if (at + (1 << k) > n) continue;
                int x = Math.max(high, top[k][at]), y = Math.min(low, bottom[k][at]);
                if (x - y <= d) {
                    at += 1 << k;
                    high = x;
                    low = y;
                }
            }
            jump[0][i] = at;
        }
        jump[0][n] = n;
        for (int k = 1; k < levels; k++)
            for (int i = 0; i <= n; i++) jump[k][i] = jump[k - 1][jump[k - 1][i]];
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int at = queries[j][0] - 1, r = queries[j][1] - 1, ans = 1;
            for (int k = levels - 1; k >= 0; k--)
                if (jump[k][at] <= r) {
                    at = jump[k][at];
                    ans += 1 << k;
                }
            out[j] = ans;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : fewestZones(a, d, queries)) sb.append(x).append('\n');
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
