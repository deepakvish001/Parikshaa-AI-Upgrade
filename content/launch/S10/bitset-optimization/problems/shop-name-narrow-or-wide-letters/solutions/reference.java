import java.io.*;
import java.util.*;

public class Main {
    static int bestWidth(int g, int[] a, int[] b) {
        int limit = 1000000;
        long[] reach = new long[limit / 64 + 1];
        reach[0] = 1L;
        int base = 0, top = 0;
        for (int i = 0; i < a.length; i++) {
            base += Math.min(a[i], b[i]);
            int s = Math.abs(a[i] - b[i]), q = s / 64, r = s % 64;
            top += s;
            for (int w = top / 64; w >= q; w--) {
                long v = reach[w - q] << r;
                if (r > 0 && w > q) v |= reach[w - q - 1] >>> (64 - r);
                reach[w] |= v;  // viz: letter
            }
        }
        int want = g - base;
        if (want <= 0) return base;
        for (int d = 0;; d++) {
            int low = want - d, high = want + d;
            if (low >= 0 && low <= top && (reach[low / 64] >>> (low % 64) & 1) != 0) return base + low;
            if (high <= top && (reach[high / 64] >>> (high % 64) & 1) != 0) return base + high;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), g = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(bestWidth(g, a, b));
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
