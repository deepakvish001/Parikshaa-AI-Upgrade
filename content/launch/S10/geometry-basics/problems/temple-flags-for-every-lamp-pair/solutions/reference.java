import java.io.*;
import java.util.*;

public class Main {
    // Post i is at (x[i], y[i]). Return the sum of twice the areas of all flags.
    static long totalCloth(int[] x, int[] y) {
        long[][] points = new long[x.length][];
        for (int i = 0; i < x.length; i++) {
            long a = x[i], b = y[i];
            if (b < 0 || (b == 0 && a < 0)) {
                a = -a;
                b = -b;
            }
            points[i] = new long[] {a, b};
        }
        Arrays.sort(points, (p, q) -> Long.signum(p[1] * q[0] - p[0] * q[1]));
        long total = 0, sx = 0, sy = 0;
        for (long[] p : points) {
            total += sx * p[1] - sy * p[0];
            sx += p[0];
            sy += p[1];  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(totalCloth(x, y));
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
