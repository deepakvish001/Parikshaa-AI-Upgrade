import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Return the smallest house position p with 2 * (weight of houses at positions <= p) >= W.
    // Weighted quickselect on a copy: random pivot position, three-way split, keep the side
    // that holds the answer. No recursion.
    static long weightedMedian(long[] xsIn, long[] wsIn) {
        long[] xs = xsIn.clone(), ws = wsIn.clone();
        long totalW = 0;
        for (long w : ws) totalW += w;
        long acc = 0;  // weight of the houses already thrown away on the left
        int lo = 0, hi = xs.length - 1;
        while (true) {
            long v = xs[lo + rng.nextInt(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;  // xs[lo..lt-1] < v, xs[lt..i-1] == v, xs[gt+1..hi] > v
            while (i <= gt) {
                if (xs[i] < v) {
                    long t = xs[lt]; xs[lt] = xs[i]; xs[i] = t;
                    t = ws[lt]; ws[lt] = ws[i]; ws[i] = t;
                    lt++; i++;
                } else if (xs[i] > v) {
                    long t = xs[gt]; xs[gt] = xs[i]; xs[i] = t;
                    t = ws[gt]; ws[gt] = ws[i]; ws[i] = t;
                    gt--;
                } else {
                    i++;
                }
            }
            long wLess = 0, wEqual = 0;
            for (int j = lo; j < lt; j++) wLess += ws[j];
            for (int j = lt; j <= gt; j++) wEqual += ws[j];
            if (2 * (acc + wLess) >= totalW) {
                hi = lt - 1;  // viz: left
            } else if (2 * (acc + wLess + wEqual) >= totalW) {
                return v;  // viz: found
            } else {
                acc += wLess + wEqual;
                lo = gt + 1;  // viz: right
            }
        }
    }

    // Return the sum of w * |x - p| over all houses. It can reach 2 * 10^18: long.
    static long totalWalk(long[] xs, long[] ws, long p) {
        long total = 0;
        for (int i = 0; i < xs.length; i++) {
            long d = xs[i] > p ? xs[i] - p : p - xs[i];
            total += ws[i] * d;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n], ws = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ws[i] = in.nextLong();
        }
        long p = weightedMedian(xs, ws);
        System.out.println(p + " " + totalWalk(xs, ws, p));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
