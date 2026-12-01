import java.io.*;
import java.util.*;

public class Main {
    // Difference array over the stretches 0..L-1 (stretch s runs from stop s to stop s + 1).
    // Group k rides on stretches a[k]..b[k]-1: +c at a, -c at b. Loads reach 4 * 10^9: long.
    // Returns {largest load, first stretch with it, number of stretches with it}.
    static long[] peakLoad(int[] c, int[] a, int[] b, int L) {
        long[] diff = new long[L + 1];
        for (int k = 0; k < c.length; k++) {
            diff[a[k]] += c[k];
            diff[b[k]] -= c[k];
        }
        long load = 0, best = -1;
        int first = -1, times = 0;
        for (int s = 0; s < L; s++) {
            load += diff[s];  // viz: stretch
            if (load > best) {
                best = load; first = s; times = 1;
            } else if (load == best) {
                times++;
            }
        }
        return new long[] {best, first, times};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        int[] c = new int[n], a = new int[n], b = new int[n];
        for (int k = 0; k < n; k++) {
            c[k] = in.nextInt();
            a[k] = in.nextInt();
            b[k] = in.nextInt();
        }
        long[] r = peakLoad(c, a, b, L);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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
