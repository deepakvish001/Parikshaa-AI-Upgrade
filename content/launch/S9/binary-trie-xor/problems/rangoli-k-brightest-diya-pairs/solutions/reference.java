import java.io.*;
import java.util.*;

public class Main {
    static long brightestPairs(int n, int k, int[] a) {
        Arrays.sort(a);
        int[][] ones = new int[30][n + 1];
        for (int j = 0; j < 30; j++)
            for (int i = 0; i < n; i++) ones[j][i + 1] = ones[j][i] + ((a[i] >> j) & 1);
        // each block is {s, e, l, r}: every code in s..e-1 can pair with every code in l..r-1
        List<int[]> blocks = new ArrayList<>();
        blocks.add(new int[] {0, n, 0, n});
        long need = 2L * k, total = 0;
        int fixed = 0;
        for (int b = 29; b >= 0; b--) {
            int[] bits = ones[b];
            List<int[]> diff = new ArrayList<>();
            List<int[]> same = new ArrayList<>();
            for (int[] p : blocks) {
                int s = p[0], e = p[1], l = p[2], r = p[3];
                int m = e - (bits[e] - bits[s]);
                int w = r - (bits[r] - bits[l]);
                if (s < m) {
                    if (w < r) diff.add(new int[] {s, m, w, r});
                    if (l < w) same.add(new int[] {s, m, l, w});
                }
                if (m < e) {
                    if (l < w) diff.add(new int[] {m, e, l, w});
                    if (w < r) same.add(new int[] {m, e, w, r});
                }
            }
            long count = 0;
            for (int[] p : diff) count += (long) (p[1] - p[0]) * (p[3] - p[2]);  // viz: count
            if (count >= need) {
                fixed |= 1 << b;  // viz: one
                blocks = diff;
            } else {
                need -= count;
                total += count * (fixed | (1 << b));  // viz: zero
                for (int j = 0; j < b; j++) {
                    int[] q = ones[j];
                    long c = 0;
                    for (int[] p : diff) {
                        long x = q[p[1]] - q[p[0]];
                        long y = q[p[3]] - q[p[2]];
                        c += x * (p[3] - p[2] - y) + (p[1] - p[0] - x) * y;
                    }
                    total += c << j;
                }
                blocks = same;
            }
        }
        total += need * fixed;  // viz: rest
        return total / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(brightestPairs(n, k, a));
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
