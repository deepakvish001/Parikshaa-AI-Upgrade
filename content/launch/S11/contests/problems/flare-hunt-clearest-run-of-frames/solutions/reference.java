import java.io.*;
import java.util.*;

public class Main {
    static long[] xs, ys;
    static long bestP = 0, bestQ = 1;

    static int chain(int lo, int hi, int side, int[] hull) {
        int size = 0;
        for (int k = lo; k <= hi; k++) {
            while (size > 1) {
                int i = hull[size - 2], j = hull[size - 1];
                if (((xs[j] - xs[i]) * (ys[k] - ys[i]) - (ys[j] - ys[i]) * (xs[k] - xs[i])) * side < 0) break;
                size--;
            }
            hull[size++] = k;
        }
        return size;
    }

    // is y * y / x larger than bestP / bestQ, in 128 bits
    static boolean better(long square, long x) {
        long highA = Math.multiplyHigh(square, bestQ), lowA = square * bestQ;
        long highB = Math.multiplyHigh(bestP, x), lowB = bestP * x;
        return highA != highB ? highA > highB : Long.compareUnsigned(lowA, lowB) > 0;
    }

    static void solve(int lo, int hi) {
        if (lo == hi) return;
        int mid = (lo + hi) / 2;
        solve(lo, mid);
        solve(mid + 1, hi);
        int[] left = new int[mid - lo + 1], right = new int[hi - mid];
        int i = chain(lo, mid, -1, left) - 1, end = chain(mid + 1, hi, 1, right) - 1, j = 0;  // viz: split
        while (true) {
            long y = ys[right[j]] - ys[left[i]];
            if (y > 0) {
                long x = xs[right[j]] - xs[left[i]];
                if (better(y * y, x)) {
                    bestP = y * y;
                    bestQ = x;
                }
            }
            if (i == 0 && j == end) return;
            if (i == 0) {
                j++;
            } else if (j == end) {
                i--;
            } else {
                int r = right[j], s = right[j + 1], l = left[i], m = left[i - 1];
                if ((ys[s] - ys[r]) * (xs[l] - xs[m]) >= (ys[l] - ys[m]) * (xs[s] - xs[r])) j++;
                else i--;
            }
        }
    }

    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    // Return {p, q}: the largest score as a fraction in lowest terms.
    static long[] clearestRun(int[] a, int[] v) {
        xs = new long[a.length + 1];
        ys = new long[a.length + 1];
        for (int i = 0; i < a.length; i++) {
            xs[i + 1] = xs[i] + v[i];
            ys[i + 1] = ys[i] + a[i];
        }
        solve(0, a.length);
        long g = gcdOf(bestP, bestQ);
        return new long[] {bestP / g, bestQ / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        long[] answer = clearestRun(a, v);
        System.out.println(answer[0] + " " + answer[1]);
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
