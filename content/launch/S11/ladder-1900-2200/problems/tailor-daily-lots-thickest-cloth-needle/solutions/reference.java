import java.io.*;
import java.util.*;

public class Main {
    static long[] low = new long[1 << 18], add = new long[1 << 18];
    static void change(int x, int l, int r, int lo, int hi, long v) {
        if (hi < l || r < lo) return;
        if (lo <= l && r <= hi) {
            low[x] += v;
            add[x] += v;
            return;
        }
        int m = (l + r) / 2;
        change(2 * x, l, m, lo, hi, v);
        change(2 * x + 1, m + 1, r, lo, hi, v);
        low[x] = Math.min(low[2 * x], low[2 * x + 1]) + add[x];
    }
    static void put(int x, int l, int r, int at, long v) {
        if (l == r) {
            low[x] = v;
            return;
        }
        int m = (l + r) / 2;
        if (at <= m) put(2 * x, l, m, at, v - add[x]);
        else put(2 * x + 1, m + 1, r, at, v - add[x]);
        low[x] = Math.min(low[2 * x], low[2 * x + 1]) + add[x];
    }
    static long ask(int x, int l, int r, int lo, int hi) {
        if (hi < l || r < lo) return 2000000000000000000L;
        if (lo <= l && r <= hi) return low[x];
        int m = (l + r) / 2;
        return Math.min(ask(2 * x, l, m, lo, hi), ask(2 * x + 1, m + 1, r, lo, hi)) + add[x];
    }
    static long minCharge(int n, int L, int R, int[] a) {
        long huge = 1000000000000000000L;
        Arrays.fill(low, huge);
        long[] dp = new long[n + 1];
        Arrays.fill(dp, huge);
        dp[0] = 0;
        int[] st = new int[n + 1];
        int top = 0;
        for (int i = 1; i <= n; i++) {
            int v = a[i - 1];
            while (top > 0 && a[st[top - 1] - 1] <= v) {
                int k = st[--top];
                change(1, 0, n, top == 0 ? 0 : st[top - 1], k - 1, v - a[k - 1]);
            }
            st[top++] = i;
            int j = i - L;
            if (j >= 0 && dp[j] < huge) {
                int lo = 0, hi = top - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (st[mid] > j) hi = mid;
                    else lo = mid + 1;
                }
                put(1, 0, n, j, dp[j] + a[st[lo] - 1]);
            }
            if (i >= L) {
                long value = ask(1, 0, n, Math.max(0, i - R), i - L);
                if (value < huge / 2) dp[i] = value;  // viz: day
            }
        }
        return dp[n] < huge ? dp[n] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), R = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(minCharge(n, L, R, a));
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
