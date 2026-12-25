import java.io.*;
import java.util.*;

public class Main {
    static long[] lessonCosts(int[] h, int[] s, int[] t) {
        int n = h.length;
        long[] all = new long[n - 1];
        for (int i = 1; i < n; i++) all[i - 1] = t[i];
        java.util.Arrays.sort(all);
        int size = 0;
        for (int i = 0; i < all.length; i++)
            if (size == 0 || all[size - 1] != all[i]) all[size++] = all[i];
        long inf = 1L << 62;
        long[] slope = new long[4 * size + 4], base = new long[4 * size + 4];
        java.util.Arrays.fill(base, inf);
        int cap = 40 * n + 10, top = 0, logged = 0;
        int[] where = new int[cap], stack = new int[n], marks = new int[n];
        long[] oldM = new long[cap], oldB = new long[cap];
        long[] cost = new long[n];
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                long x = t[i], best = inf;
                int node = 1, lo = 0, hi = size - 1;
                while (true) {
                    best = Math.min(best, slope[node] * x + base[node]);
                    if (lo == hi) break;
                    int mid = (lo + hi) / 2;
                    if (x <= all[mid]) { node = 2 * node; hi = mid; }
                    else { node = 2 * node + 1; lo = mid + 1; }
                }
                cost[i] = best;
            }
            while (top > 0 && h[stack[top - 1]] <= h[i]) {
                int mark = marks[--top];
                while (logged > mark) {
                    logged--;
                    slope[where[logged]] = oldM[logged];
                    base[where[logged]] = oldB[logged];
                }
            }
            stack[top] = i; marks[top++] = logged;  // viz: push
            if (size == 0) continue;
            long m = s[i], b = cost[i];
            int node = 1, lo = 0, hi = size - 1;
            while (true) {
                int mid = (lo + hi) / 2;
                if (m * all[mid] + b < slope[node] * all[mid] + base[node]) {
                    where[logged] = node; oldM[logged] = slope[node]; oldB[logged] = base[node]; logged++;
                    long pm = slope[node], pb = base[node];
                    slope[node] = m; base[node] = b; m = pm; b = pb;
                }
                if (lo == hi) break;
                if (m * all[lo] + b < slope[node] * all[lo] + base[node]) { node = 2 * node; hi = mid; }
                else if (m * all[hi] + b < slope[node] * all[hi] + base[node]) { node = 2 * node + 1; lo = mid + 1; }
                else break;
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n], s = new int[n], t = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long c : lessonCosts(h, s, t)) out.append(c).append(' ');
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
