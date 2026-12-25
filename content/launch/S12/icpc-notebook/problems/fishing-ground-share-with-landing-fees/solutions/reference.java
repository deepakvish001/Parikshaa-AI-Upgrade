import java.io.*;
import java.util.*;

public class Main {
    // h[i] is {x, y, f, own}. Return the area that goes to our harbours.
    static double coopArea(int W, int H, long[][] h) {
        double total = 0;
        int n = h.length;
        double[][] shape = new double[n + 8][2], kept = new double[n + 8][2];
        for (int i = 0; i < n; i++) {
            long x = h[i][0], y = h[i][1], f = h[i][2];
            if (h[i][3] == 0) continue;
            int m = 4;
            shape[0] = new double[] {0, 0};
            shape[1] = new double[] {W, 0};
            shape[2] = new double[] {W, H};
            shape[3] = new double[] {0, H};
            for (int j = 0; j < n && m > 0; j++) {
                if (j == i) continue;
                long u = h[j][0], v = h[j][1], g = h[j][2];
                double a = 2 * (u - x), b = 2 * (v - y);
                double c = u * u + v * v + g - x * x - y * y - f;
                int size = 0;
                for (int k = 0; k < m; k++) {
                    double[] p = shape[k], r = shape[(k + 1) % m];
                    double s = a * p[0] + b * p[1] - c;
                    double t = a * r[0] + b * r[1] - c;
                    if (s <= 0) kept[size++] = p;
                    if (s * t < 0) {
                        double z = s / (s - t);
                        kept[size++] = new double[] {p[0] + (r[0] - p[0]) * z, p[1] + (r[1] - p[1]) * z};
                    }
                }
                double[][] swap = shape;
                shape = kept;
                kept = swap;
                m = size;  // viz: cut
            }
            double area = 0;
            for (int k = 0; k < m; k++) {
                double[] p = shape[k], r = shape[(k + 1) % m];
                area += p[0] * r[1] - r[0] * p[1];
            }
            total += Math.abs(area) / 2;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int W = in.nextInt(), H = in.nextInt(), n = in.nextInt();
        long[][] h = new long[n][4];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < 4; k++) h[i][k] = in.nextLong();
        System.out.println(String.format(Locale.ROOT, "%.9f", coopArea(W, H, h)));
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
