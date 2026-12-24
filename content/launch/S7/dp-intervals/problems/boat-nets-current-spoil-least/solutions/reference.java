import java.io.*;
import java.util.*;

public class Main {
    static long leastLoss(int s, int[] x, int[] r) {
        int n = x.length, m = n + 1, k = 0;
        while (k < n && x[k] < s) k++;
        long[] at = new long[m], rate = new long[m];
        for (int i = 0; i < m; i++) {
            at[i] = i < k ? x[i] : i == k ? s : x[i - 1];
            rate[i] = i < k ? r[i] : i == k ? 0 : r[i - 1];
        }
        long[] pre = new long[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + rate[i];
        long total = pre[m], big = 1L << 60;
        long[] left = new long[m], right = new long[m];
        Arrays.fill(left, big);
        Arrays.fill(right, big);
        for (int i = k; i >= 0; i--) {
            long[] belowLeft = left, belowRight = right;
            left = new long[m];
            right = new long[m];
            Arrays.fill(left, big);
            Arrays.fill(right, big);
            for (int j = k; j < m; j++) {
                if (i == k && j == k) {
                    left[j] = right[j] = 0;
                    continue;
                }
                if (i < k) {
                    long out = total - pre[j + 1] + pre[i + 1];
                    left[j] = Math.min(belowLeft[j] + 2 * (at[i + 1] - at[i]) * out, belowRight[j] + 2 * (at[j] - at[i]) * out);
                }
                if (j > k) {
                    long out = total - pre[j] + pre[i];
                    right[j] = Math.min(right[j - 1] + (at[j] - at[j - 1]) * out, left[j - 1] + (at[j] - at[i]) * out);
                }
            }
            int row = i;  // viz: row
        }
        return Math.min(left[m - 1], right[m - 1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[] x = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        System.out.println(leastLoss(s, x, r));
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
