import java.io.*;
import java.util.*;

public class Main {
    static long scoreAt(long x, int k, int[] p, int[] w, int[] c, long[] t) {
        for (int i = 0; i < p.length; i++) t[i] = (long) w[i] * Math.abs(x - p[i]) + c[i];
        Arrays.sort(t);
        long sum = 0;
        for (int i = t.length - k; i < t.length; i++) sum += t[i];
        return sum;
    }

    // Return {x, score}: the smallest integer x with the smallest score.
    static long[] bestDispatch(int n, int k, int[] p, int[] w, int[] c) {
        long[] t = new long[n];
        long lo = p[0], hi = p[0];
        for (int v : p) {
            lo = Math.min(lo, v);
            hi = Math.max(hi, v);
        }
        while (lo < hi) {
            long mid = Math.floorDiv(lo + hi, 2L);
            long here = scoreAt(mid, k, p, w, c, t), right = scoreAt(mid + 1, k, p, w, c, t);  // viz: probe
            if (here <= right) hi = mid;
            else lo = mid + 1;
        }
        return new long[] {lo, scoreAt(lo, k, p, w, c, t)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] p = new int[n], w = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            w[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        long[] r = bestDispatch(n, k, p, w, c);
        System.out.println(r[0] + " " + r[1]);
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
