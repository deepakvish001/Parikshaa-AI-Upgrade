import java.io.*;
import java.util.*;

public class Main {
    static final long INF = 1000000000000000000L;

    static class Side {
        final long[] places, left, right;
        final long w;
        long extra = 0, best = INF;
        final int size;

        Side(long[] places, int size, long w) {
            this.places = places;
            this.size = size;
            this.w = w;
            left = new long[size + 1];
            right = new long[size + 1];
            Arrays.fill(left, INF);
            Arrays.fill(right, INF);
        }

        void put(int i, long value) {
            long stored = value - extra;
            best = Math.min(best, stored);
            for (int at = i + 1; at <= size; at += at & -at) left[at] = Math.min(left[at], stored - w * places[i]);
            for (int at = size - i; at <= size; at += at & -at) right[at] = Math.min(right[at], stored + w * places[i]);
        }

        long reach(int i) {
            long low = INF, high = INF, here = w * places[i];
            for (int at = i + 1; at > 0; at &= at - 1) low = Math.min(low, left[at]);
            for (int at = size - i; at > 0; at &= at - 1) high = Math.min(high, right[at]);
            return extra + Math.min(low + here, high - here);
        }
    }

    static long cheapestFuel(long sa, long sb, long p, long q, long[] x) {
        long[] all = Arrays.copyOf(x, x.length + 2);
        all[x.length] = sa;
        all[x.length + 1] = sb;
        Arrays.sort(all);
        int size = 0;
        for (long v : all) if (size == 0 || all[size - 1] != v) all[size++] = v;
        Side aLast = new Side(all, size, q), bLast = new Side(all, size, p);
        aLast.put(Arrays.binarySearch(all, 0, size, sb), p * Math.abs(x[0] - sa));
        bLast.put(Arrays.binarySearch(all, 0, size, sa), q * Math.abs(x[0] - sb));
        long prev = x[0];
        for (int i = 1; i < x.length; i++) {
            long now = x[i];
            int at = Arrays.binarySearch(all, 0, size, now);
            long toB = aLast.reach(at), toA = bLast.reach(at);
            aLast.extra += p * Math.abs(now - prev);
            bLast.extra += q * Math.abs(now - prev);
            int back = Arrays.binarySearch(all, 0, size, prev);
            bLast.put(back, toB);
            aLast.put(back, toA);
            prev = now;  // viz: serve
        }
        return Math.min(aLast.best + aLast.extra, bLast.best + bLast.extra);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long sa = in.nextLong(), sb = in.nextLong(), p = in.nextLong(), q = in.nextLong();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        System.out.println(cheapestFuel(sa, sb, p, q, x));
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
