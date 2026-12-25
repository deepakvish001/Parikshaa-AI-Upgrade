import java.io.*;
import java.util.*;

public class Main {
    // a, w, lo, hi are for days 0..n-1 (lo[0] = hi[0] = 0). Return the smallest total loss.
    static long leastLoss(int n, long[] a, long[] w, long[] lo, long[] hi) {
        PriorityQueue<long[]> left = new PriorityQueue<>((p, q) -> Long.compare(q[0], p[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        long shiftLeft = 0, shiftRight = 0, best = 0;
        for (int i = 0; i < n; i++) {
            shiftLeft += lo[i];
            shiftRight += hi[i];
            long place = a[i], rest = w[i], moved = 0;
            while (rest > 0 && !left.isEmpty() && left.peek()[0] + shiftLeft > place) {
                long[] e = left.poll();
                long top = e[0] + shiftLeft, take = Math.min(rest, e[1]);
                if (take < e[1]) left.add(new long[] {e[0], e[1] - take});
                right.add(new long[] {top - shiftRight, take});
                best += take * (top - place);
                moved += take;
                rest -= take;
            }
            if (moved > 0) left.add(new long[] {place - shiftLeft, moved});
            if (rest > 0) right.add(new long[] {place - shiftRight, rest});
            rest = w[i];
            moved = 0;
            while (rest > 0 && !right.isEmpty() && right.peek()[0] + shiftRight < place) {
                long[] e = right.poll();
                long top = e[0] + shiftRight, take = Math.min(rest, e[1]);
                if (take < e[1]) right.add(new long[] {e[0], e[1] - take});
                left.add(new long[] {top - shiftLeft, take});
                best += take * (place - top);
                moved += take;
                rest -= take;
            }
            if (moved > 0) right.add(new long[] {place - shiftRight, moved});
            if (rest > 0) left.add(new long[] {place - shiftLeft, rest});  // viz: day
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], w = new long[n], lo = new long[n], hi = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            w[i] = in.nextLong();
            if (i > 0) {
                lo[i] = in.nextLong();
                hi[i] = in.nextLong();
            }
        }
        System.out.println(leastLoss(n, a, w, lo, hi));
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
