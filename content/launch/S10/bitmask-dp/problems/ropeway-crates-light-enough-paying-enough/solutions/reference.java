import java.io.*;
import java.util.*;

public class Main {
    static long[][] subsets(long[] w, long[] f, int from, int to) {
        long[][] out = new long[1 << (to - from)][2];
        int size = 1;
        for (int i = from; i < to; i++) {
            for (int k = 0; k < size; k++) {
                out[size + k][0] = out[k][0] + w[i];
                out[size + k][1] = out[k][1] + f[i];
            }
            size *= 2;
        }
        return out;
    }
    // Return how many sets have weight <= limit and fare >= target.
    static long countLoads(int n, long[] w, long[] f, long limit, long target) {
        long[][] left = subsets(w, f, 0, n / 2);
        long[][] right = subsets(w, f, n / 2, n);
        Arrays.sort(left, (x, y) -> Long.compare(y[0], x[0]));
        Arrays.sort(right, (x, y) -> Long.compare(x[0], y[0]));
        long[] fares = new long[right.length];
        for (int i = 0; i < right.length; i++) fares[i] = right[i][1];
        Arrays.sort(fares);
        int m = 0;
        for (int i = 0; i < fares.length; i++)
            if (m == 0 || fares[m - 1] != fares[i]) fares[m++] = fares[i];
        int[] tree = new int[m + 1];
        int added = 0;
        long total = 0;
        for (long[] l : left) {
            long room = limit - l[0];
            while (added < right.length && right[added][0] <= room) {
                for (int at = lower(fares, m, right[added][1]) + 1; at <= m; at += at & -at) tree[at]++;
                added++;
            }
            long low = 0;
            for (int at = lower(fares, m, target - l[1]); at > 0; at &= at - 1) low += tree[at];
            total += added - low;  // viz: pair
        }
        return total;
    }
    static int lower(long[] a, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong(), target = in.nextLong();
        long[] w = new long[n], f = new long[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextLong();
            f[i] = in.nextLong();
        }
        System.out.println(countLoads(n, w, f, limit, target));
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
