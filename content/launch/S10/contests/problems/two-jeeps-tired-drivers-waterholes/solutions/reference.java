import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = 1000000000000000000L;
    static int size;

    static void put(long[] tree, int at, long value) {
        int node = size + at;
        tree[node] = value;
        for (node >>= 1; node > 0; node >>= 1) tree[node] = Math.min(tree[2 * node], tree[2 * node + 1]);
    }

    static long lowest(long[] tree, int left, int right) {
        long best = FAR;
        for (left += size, right += size; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) best = Math.min(best, tree[left++]);
            if ((right & 1) == 1) best = Math.min(best, tree[--right]);
        }
        return best;
    }

    // a[0..n-1] are the waterholes in day order. Return the smallest total distance.
    static long leastDriving(int n, int d, long s, long t, long[] a) {
        long[] run = new long[n], swapAt = new long[n], keys = a.clone();
        for (int i = 1; i < n; i++) run[i] = run[i - 1] + Math.abs(a[i] - a[i - 1]);
        Arrays.sort(keys);
        int[] place = new int[n], used = new int[n];
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (keys[mid] < a[i]) lo = mid + 1;
                else hi = mid;
            }
            place[i] = lo + used[lo]++;
        }
        size = 1;
        while (size < n) size *= 2;
        long[] under = new long[2 * size], over = new long[2 * size];
        Arrays.fill(under, FAR);
        Arrays.fill(over, FAR);
        for (int i = 0; i + 1 < n; i++) {
            int old = i - d - 1;
            if (old >= 0) {
                put(under, place[old], FAR);
                put(over, place[old], FAR);
            }
            long x = a[i + 1];
            int cut = 0, hi = n;
            while (cut < hi) {
                int mid = (cut + hi) / 2;
                if (keys[mid] <= x) cut = mid + 1;
                else hi = mid;
            }
            long best = Math.min(lowest(under, 0, cut) + x, lowest(over, cut, n) - x) + run[i];
            if (i < d) {
                long first = Math.min(Math.abs(a[0] - s) + Math.abs(x - t), Math.abs(a[0] - t) + Math.abs(x - s)) + run[i];
                best = Math.min(best, first);
            }
            swapAt[i] = best;  // viz: swap
            long base = best - run[i + 1];
            put(under, place[i], base - a[i]);
            put(over, place[i], base + a[i]);
        }
        long total = FAR;
        if (n <= d) total = Math.min(Math.abs(a[0] - s), Math.abs(a[0] - t)) + run[n - 1];
        for (int j = Math.max(0, n - 1 - d); j + 1 < n; j++)
            total = Math.min(total, swapAt[j] + run[n - 1] - run[j + 1]);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        long s = in.nextLong(), t = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(leastDriving(n, d, s, t, a));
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
