import java.io.*;
import java.util.*;

public class Main {
    // Posts are (x[i], y[i]), counter-clockwise. Return the number of allowed fences.
    static long countFences(int n, long k, int[] x, int[] y) {
        long[] px = new long[2 * n], py = new long[2 * n], area = new long[2 * n + 1];
        for (int t = 0; t < 2 * n; t++) {
            px[t] = x[t % n] - x[0];
            py[t] = y[t % n] - y[0];
        }
        for (int t = 0; t < 2 * n; t++) {
            int u = (t + 1) % n;
            area[t + 1] = area[t] + px[t] * py[u] - px[u] * py[t];
        }
        long total = area[n], found = 0;
        int lo = 1, hi = 1;
        for (int i = 0; i < n; i++) {
            if (lo <= i) lo = i + 1;
            while (lo < i + n && area[lo] - area[i] + px[lo] * py[i] - px[i] * py[lo] < k) lo++;
            if (hi < lo) hi = lo;
            while (hi < i + n && area[hi] - area[i] + px[hi] * py[i] - px[i] * py[hi] <= total - k) hi++;
            found += hi - lo;  // viz: post
        }
        return found / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(countFences(n, k, x, y));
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
