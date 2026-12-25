import java.io.*;
import java.util.*;

public class Main {
    static int size = 1;
    static long[] top, add;

    static void climb(int p) {
        for (p /= 2; p > 0; p /= 2) top[p] = Math.max(top[2 * p], top[2 * p + 1]) + add[p];
    }

    static void rangeAdd(int left, int right, long v) {
        int l = left + size, r = right + size;
        int first = l, last = r - 1;
        for (; l < r; l /= 2, r /= 2) {
            if ((l & 1) == 1) {
                top[l] += v;
                add[l] += v;
                l++;
            }
            if ((r & 1) == 1) {
                --r;
                top[r] += v;
                add[r] += v;
            }
        }
        climb(first);
        climb(last);
    }

    static long rangeMax(int left, int right) {
        int l = left + size, r = right - 1 + size;
        long a = top[l], b = top[r];
        while (l / 2 != r / 2) {
            if ((l & 1) == 0) a = Math.max(a, top[l + 1]);
            if ((r & 1) == 1) b = Math.max(b, top[r - 1]);
            l /= 2;
            r /= 2;
            a += add[l];
            b += add[r];
        }
        long res = Math.max(a, b);
        for (l /= 2; l > 0; l /= 2) res += add[l];
        return res;
    }

    // c holds the kitchens of the orders, from the first order. Return the profit.
    static long bestProfit(int n, int k, int longest, long bonus, long fee, int[] c) {
        while (size < n) size *= 2;
        top = new long[2 * size];
        add = new long[2 * size];
        Arrays.fill(top, -(1L << 60));
        int[] count = new int[n + 1];
        for (int x : c) count[x]++;
        int[][] seen = new int[n + 1][];
        for (int x = 1; x <= n; x++) seen[x] = new int[count[x]];
        int[] used = new int[n + 1];
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            top[size + i - 1] = best[i - 1];
            climb(size + i - 1);
            int x = c[i - 1];
            int[] where = seen[x];
            where[used[x]++] = i;
            int m = used[x];
            if (m >= k) rangeAdd(m > k ? where[m - k - 1] : 0, where[m - k], bonus);
            if (m > k) rangeAdd(m > k + 1 ? where[m - k - 2] : 0, where[m - k - 1], -bonus);
            best[i] = rangeMax(Math.max(0, i - longest), i) - fee;  // viz: best
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), longest = in.nextInt();
        long bonus = in.nextLong(), fee = in.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(bestProfit(n, k, longest, bonus, fee, c));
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
