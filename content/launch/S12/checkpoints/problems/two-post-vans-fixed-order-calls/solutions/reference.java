import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = Long.MAX_VALUE / 4;

    static class Side {
        long w, add, low = FAR;
        long[] left, right;

        Side(long w, int size) {
            this.w = w;
            left = new long[size + 1];
            right = new long[size + 1];
            Arrays.fill(left, FAR);
            Arrays.fill(right, FAR);
        }

        void put(int k, long y, long value) {
            int size = left.length - 1;
            for (int i = k; i <= size; i += i & -i) left[i] = Math.min(left[i], value - w * y);
            for (int i = size + 1 - k; i <= size; i += i & -i) right[i] = Math.min(right[i], value + w * y);
            low = Math.min(low, value);
        }

        long ask(int k, long at) {
            int size = left.length - 1;
            long a = FAR, b = FAR;
            for (int i = k; i > 0; i &= i - 1) a = Math.min(a, left[i]);
            for (int i = size + 1 - k; i > 0; i &= i - 1) b = Math.min(b, right[i]);
            return Math.min(a + w * at, b - w * at) + add;
        }
    }

    static int index(long[] spots, int size, long v) {
        return Arrays.binarySearch(spots, 0, size, v) + 1;
    }

    // x lists the calls in order. Return the smallest total cost.
    static long cheapestTrips(long p, long q, long s, long t, long[] x) {
        long[] spots = Arrays.copyOf(x, x.length + 2);
        spots[x.length] = s;
        spots[x.length + 1] = t;
        Arrays.sort(spots);
        int size = 0;
        for (long v : spots) if (size == 0 || spots[size - 1] != v) spots[size++] = v;
        Side a = new Side(q, size), b = new Side(p, size);
        long r = x[0];
        a.put(index(spots, size, t), t, p * Math.abs(r - s));
        b.put(index(spots, size, s), s, q * Math.abs(r - t));
        for (int i = 1; i < x.length; i++) {
            long at = x[i];
            long newA = b.ask(index(spots, size, at), at);
            long newB = a.ask(index(spots, size, at), at);
            a.add += p * Math.abs(at - r);
            b.add += q * Math.abs(at - r);  // viz: same
            a.put(index(spots, size, r), r, newA - a.add);
            b.put(index(spots, size, r), r, newB - b.add);  // viz: switch
            r = at;
        }
        return Math.min(a.low + a.add, b.low + b.add);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong(), q = in.nextLong(), s = in.nextLong(), t = in.nextLong();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        System.out.println(cheapestTrips(p, q, s, t, x));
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
