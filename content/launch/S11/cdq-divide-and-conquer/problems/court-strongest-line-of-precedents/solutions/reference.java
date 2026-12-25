import java.io.*;
import java.util.*;

public class Main {
    static int[] a, s, t, w;
    static long[] total;

    static void solve(int lo, int hi) {
        if (hi - lo == 1) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        long[] left = byLevel(lo, mid), right = byLevel(mid, hi);
        int[] x = Arrays.copyOfRange(t, mid, hi);
        Arrays.sort(x);
        int size = 1;
        while (size < x.length) size *= 2;
        long[] slope = new long[2 * size], height = new long[2 * size], points = new long[size];
        Arrays.fill(height, -(1L << 60));
        for (int i = 0; i < size; i++) points[i] = x[Math.min(i, x.length - 1)];
        int p = 0;
        for (long key : right) {
            int i = (int) (key & 0xfffff);
            for (; p < left.length && a[(int) (left[p] & 0xfffff)] <= a[i]; p++) {
                int j = (int) (left[p] & 0xfffff);
                long m = s[j], c = total[j];
                for (int node = 1, begin = 0, half = size / 2; ; half /= 2) {
                    long at = points[begin + half];
                    if (m * at + c > slope[node] * at + height[node]) {
                        long keepM = slope[node], keepC = height[node];
                        slope[node] = m;
                        height[node] = c;
                        m = keepM;
                        c = keepC;
                    }
                    if (half == 0) break;
                    if (m > slope[node]) {
                        node = 2 * node + 1;
                        begin += half;
                    } else node = 2 * node;
                }
            }
            long gain = 0;
            int place = Arrays.binarySearch(x, t[i]);
            for (int node = size + place; node > 0; node /= 2) gain = Math.max(gain, slope[node] * t[i] + height[node]);
            total[i] = Math.max(total[i], w[i] + gain);  // viz: judge
        }
        solve(mid, hi);
    }

    static long[] byLevel(int lo, int hi) {
        long[] keys = new long[hi - lo];
        for (int i = lo; i < hi; i++) keys[i - lo] = ((long) a[i] << 20) | i;
        Arrays.sort(keys);
        return keys;
    }
    // a, s, t, w: level, authority, length and own value of each judgment, in date order.
    static long strongestLine(int[] levels, int[] authority, int[] length, int[] value) {
        a = levels;
        s = authority;
        t = length;
        w = value;
        total = new long[a.length];
        for (int i = 0; i < a.length; i++) total[i] = w[i];
        solve(0, a.length);
        long best = total[0];
        for (long one : total) best = Math.max(best, one);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] levels = new int[n], authority = new int[n], length = new int[n], value = new int[n];
        for (int i = 0; i < n; i++) {
            levels[i] = in.nextInt();
            authority[i] = in.nextInt();
            length[i] = in.nextInt();
            value[i] = in.nextInt();
        }
        System.out.println(strongestLine(levels, authority, length, value));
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
