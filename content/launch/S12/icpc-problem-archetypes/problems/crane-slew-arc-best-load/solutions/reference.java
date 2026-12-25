import java.io.*;
import java.util.*;

public class Main {
    static class Event {
        int half, kind;
        double ratio;
        long change;

        Event(long x, long y, int kind, long change) {
            half = halfOf(x, y);
            ratio = ratioOf(x, y);
            this.kind = kind;
            this.change = change;
        }
    }

    static int halfOf(long x, long y) {
        if (y == 0) return x > 0 ? 0 : 1;
        return y > 0 ? 0 : 1;
    }

    static double ratioOf(long x, long y) {
        if (y == 0) return Double.NEGATIVE_INFINITY;
        return (double) -x / y + 0.0;
    }

    static long bestSwing(long a, long b, long[] xs, long[] ys, long[] ws) {
        int limitHalf = halfOf(a, b);
        double limitRatio = ratioOf(a, b);
        Event[] events = new Event[2 * xs.length];
        long total = 0;
        for (int i = 0; i < xs.length; i++) {
            long x = xs[i], y = ys[i], w = ws[i];
            events[2 * i] = new Event(x * a + y * b, y * a - x * b, 0, w);
            events[2 * i + 1] = new Event(x, y, 1, -w);
            int half = halfOf(x, y);
            if (half < limitHalf || (half == limitHalf && ratioOf(x, y) < limitRatio)) total += w;
        }
        Arrays.sort(events, (p, q) -> {
            if (p.half != q.half) return Integer.compare(p.half, q.half);
            if (p.ratio != q.ratio) return Double.compare(p.ratio, q.ratio);
            return Integer.compare(p.kind, q.kind);
        });
        long best = Math.max(0, total);
        for (int i = 0; i < events.length; i++) {
            total += events[i].change;  // viz: event
            if (i + 1 == events.length || events[i + 1].half != events[i].half || events[i + 1].ratio != events[i].ratio || events[i + 1].kind != events[i].kind) {
                best = Math.max(best, total);  // viz: record
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long a = in.nextLong(), b = in.nextLong();
        long[] xs = new long[n], ys = new long[n], ws = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
            ws[i] = in.nextLong();
        }
        System.out.println(bestSwing(a, b, xs, ys, ws));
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
