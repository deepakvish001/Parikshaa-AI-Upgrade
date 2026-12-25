import java.io.*;
import java.util.*;

public class Main {
    // grooves[i] is {x, y, r}. Return the length, or -1.
    static double shortestWalk(int[][] grooves) {
        int n = grooves.length;
        if (n == 1) return 0;
        ArrayList<ArrayList<double[]>> on = new ArrayList<>();
        for (int i = 0; i < n; i++) on.add(new ArrayList<>());
        on.get(0).add(new double[] {0, 0});
        on.get(n - 1).add(new double[] {0, 1});
        int nodes = 2;
        for (int i = 0; i < n; i++) {
            long x = grooves[i][0], y = grooves[i][1], r = grooves[i][2];
            for (int j = i + 1; j < n; j++) {
                long dx = grooves[j][0] - x, dy = grooves[j][1] - y, s = grooves[j][2];
                long dd = dx * dx + dy * dy;
                if (dd == 0 || dd < (r - s) * (r - s) || dd > (r + s) * (r + s)) continue;
                long along = dd + r * r - s * s;
                double height = Math.sqrt((double) (4 * dd * r * r - along * along));
                for (int k = 0; k < 2; k++) {
                    double side = k == 0 ? height : -height;
                    double px = (double) (along * dx) - side * dy;
                    double py = (double) (along * dy) + side * dx;
                    on.get(i).add(new double[] {Math.atan2(py, px), nodes});
                    on.get(j).add(new double[] {Math.atan2(py - 2.0 * dd * dy, px - 2.0 * dd * dx), nodes});
                    nodes++;
                }
            }
        }
        ArrayList<ArrayList<double[]>> edges = new ArrayList<>();
        for (int i = 0; i < nodes; i++) edges.add(new ArrayList<>(4));
        for (int i = 0; i < n; i++) {
            ArrayList<double[]> ring = on.get(i);
            ring.sort((a, b) -> Double.compare(a[0], b[0]));
            int m = ring.size();
            for (int k = 0; k < m; k++) {
                double[] a = ring.get((k + m - 1) % m), b = ring.get(k);
                double turn = b[0] - a[0];
                if (turn < 0) turn += 2 * Math.PI;
                double w = grooves[i][2] * turn;
                edges.get((int) a[1]).add(new double[] {b[1], w});
                edges.get((int) b[1]).add(new double[] {a[1], w});
            }
        }
        double[] dist = new double[nodes];
        Arrays.fill(dist, 1e18);
        dist[0] = 0;
        PriorityQueue<double[]> heap = new PriorityQueue<>((a, b) -> Double.compare(a[0], b[0]));
        heap.add(new double[] {0, 0});
        while (!heap.isEmpty()) {
            double[] top = heap.poll();  // viz: pop
            double d = top[0];
            int p = (int) top[1];
            if (p == 1) return d;
            if (d > dist[p]) continue;
            for (double[] e : edges.get(p)) {
                int q = (int) e[0];
                if (d + e[1] < dist[q]) {
                    dist[q] = d + e[1];
                    heap.add(new double[] {dist[q], q});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] grooves = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) grooves[i][j] = in.nextInt();
        double answer = shortestWalk(grooves);
        if (answer < 0) System.out.println(-1);
        else System.out.printf("%.9f%n", answer);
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
