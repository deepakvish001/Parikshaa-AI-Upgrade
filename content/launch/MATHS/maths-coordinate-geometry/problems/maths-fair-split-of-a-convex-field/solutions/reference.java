import java.io.*;
import java.util.*;

public class Main {
    static long wedge(long[] x, long[] y, int i) {
        return Math.abs((x[i] - x[0]) * (y[i + 1] - y[0]) - (y[i] - y[0]) * (x[i + 1] - x[0]));
    }

    // Return {k, difference of twice the areas}.
    static long[] fairBund(long[] x, long[] y) {
        int n = x.length;
        long total = 0;
        for (int i = 1; i + 1 < n; i++) total += wedge(x, y, i);
        long part = 0, best = -1;
        int bestK = 0;
        for (int k = 3; k < n; k++) {
            part += wedge(x, y, k - 2);  // viz: grow
            long gap = Math.abs(total - part - part);
            if (best < 0 || gap < best) {
                best = gap;
                bestK = k;
            }
        }
        return new long[] {bestK, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] a = fairBund(x, y);
        System.out.println(a[0] + " " + a[1]);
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
