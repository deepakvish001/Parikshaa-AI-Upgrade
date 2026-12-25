import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] top, add;

    static void pull(int node) {
        for (node >>= 1; node > 0; node >>= 1) top[node] = Math.max(top[2 * node], top[2 * node + 1]) + add[node];
    }

    static void rangeAdd(int lo, int hi, int delta) {
        int l = lo + size, r = hi + size;
        int first = l, last = r - 1;
        for (; l < r; l >>= 1, r >>= 1) {
            if ((l & 1) == 1) { top[l] += delta; add[l] += delta; l++; }
            if ((r & 1) == 1) { --r; top[r] += delta; add[r] += delta; }
        }
        pull(first);
        pull(last);
    }

    static int maxPairs(int n, int[] a) {
        size = 1;
        while (size < n) size *= 2;
        top = new int[2 * size];
        add = new int[2 * size];
        Arrays.fill(top, -1000000000);
        int[] count = new int[n + 1], last = new int[n + 1], before = new int[n + 1];
        int[] previous = new int[n + 1];
        int best = 0;
        for (int i = 1; i <= n; i++) {
            top[size + i - 1] = best;
            pull(size + i - 1);
            int shop = a[i - 1];
            int p1 = last[shop], p2 = p1 == 0 ? 0 : previous[p1], p3 = p2 == 0 ? 0 : previous[p2];
            if (p1 > 0) rangeAdd(p2, p1, 1);
            if (p2 > 0) rangeAdd(p3, p2, -1);
            previous[i] = p1;
            last[shop] = i;
            best = top[1];  // viz: take
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(maxPairs(n, a));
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
