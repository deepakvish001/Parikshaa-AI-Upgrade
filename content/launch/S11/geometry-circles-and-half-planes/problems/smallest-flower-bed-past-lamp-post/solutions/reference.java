import java.io.*;
import java.util.*;

public class Main {
    // corners[i] = {x, y}, counter-clockwise; (px, py) is the lamp post. Return the area.
    static double smallestBed(long[][] corners, long px, long py) {
        int n = corners.length;
        double[] vx = new double[n], vy = new double[n], cr = new double[n], pre = new double[2 * n + 1];
        for (int i = 0; i < n; i++) {
            vx[i] = corners[i][0] - px;
            vy[i] = corners[i][1] - py;
        }
        for (int i = 0; i < n; i++) cr[i] = vx[i] * vy[(i + 1) % n] - vy[i] * vx[(i + 1) % n];
        for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + cr[i % n];
        double total = pre[n], best = total;
        int j = 0;
        while (true) {
            int k = (j + 1) % n;
            if (vx[j] * -vy[0] - vy[j] * -vx[0] >= 0 && vx[k] * -vy[0] - vy[k] * -vx[0] < 0) break;
            j++;
        }
        int i = 0;
        double dx = vx[0], dy = vy[0];
        while (i < n) {
            int a = i, b = j % n, a1 = (a + 1) % n, b1 = (b + 1) % n;
            double ex = vx[a1] - vx[a], ey = vy[a1] - vy[a];
            double fx = vx[b1] - vx[b], fy = vy[b1] - vy[b];
            double turn = vx[a1] * -vy[b1] - vy[a1] * -vx[b1];
            double nx = turn >= 0 ? vx[a1] : -vx[b1];
            double ny = turn >= 0 ? vy[a1] : -vy[b1];
            double[] wx = {dx, 0}, wy = {dy, 0};
            int walls = 1;
            double det = ex * fy - ey * fx;
            if (det != 0) {
                double mx = (-cr[a] * fx - cr[b] * ex) / det;
                double my = (-cr[a] * fy - cr[b] * ey) / det;
                if (dx * my - dy * mx > 0 && mx * ny - my * nx > 0) {
                    wx[1] = mx;
                    wy[1] = my;
                    walls = 2;
                }
            }
            for (int w = 0; w < walls; w++) {
                double t = cr[a] / (wx[w] * ey - wy[w] * ex);
                double s = cr[b] / (wy[w] * fx - wx[w] * fy);
                double first = t * (wx[w] * vy[a1] - wy[w] * vx[a1]);
                double last = -s * (vx[b] * wy[w] - vy[b] * wx[w]);
                double area = first + (pre[j] - pre[i + 1]) + last;
                best = Math.min(best, Math.min(area, total - area));  // viz: wall
            }
            dx = nx;
            dy = ny;
            if (turn >= 0) i++;
            if (turn <= 0) j++;
        }
        return best / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long px = in.nextLong(), py = in.nextLong();
        long[][] corners = new long[n][2];
        for (int i = 0; i < n; i++) {
            corners[i][0] = in.nextLong();
            corners[i][1] = in.nextLong();
        }
        System.out.println(String.format("%.9f", smallestBed(corners, px, py)));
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
