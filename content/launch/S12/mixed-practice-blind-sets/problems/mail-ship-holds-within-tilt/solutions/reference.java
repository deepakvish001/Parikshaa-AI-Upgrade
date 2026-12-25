import java.io.*;
import java.util.*;

public class Main {
    static long[] w, first;
    static long big, last, total;

    static int below(long x) {
        int lo = 0, hi = first.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (first[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static void walk(int i, long s, long low, long high) {
        if (high - low > 2 * big) return;
        if (i == w.length) {
            long lo = Math.max(-big - low, -last - s), hi = Math.min(big - high, last - s);
            if (lo <= hi) {
                total += below(hi + 1) - below(lo);  // viz: match
            }
            return;
        }
        walk(i + 1, s + w[i], low, Math.max(high, s + w[i]));
        walk(i + 1, s - w[i], Math.min(low, s - w[i]), high);
    }

    // Return the number of ways to choose holds; limit is B and end is T.
    static long safeLoadings(int n, long[] weights, long limit, long end) {
        w = weights;
        big = limit;
        last = end;
        total = 0;
        int half = n / 2;
        long[] list = {0};
        for (int i = 0; i < half; i++) {
            long[] grown = new long[list.length * 2];
            int size = 0;
            for (long d : list) {
                if (d + w[i] <= big) grown[size++] = d + w[i];
                if (d - w[i] >= -big) grown[size++] = d - w[i];
            }
            list = Arrays.copyOf(grown, size);
        }
        Arrays.sort(list);
        first = list;
        walk(half, 0, 0, 0);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong(), end = in.nextLong();
        long[] weights = new long[n];
        for (int i = 0; i < n; i++) weights[i] = in.nextLong();
        System.out.println(safeLoadings(n, weights, limit, end));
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
