import java.io.*;
import java.util.*;

public class Main {
    static final Random GEN = new Random(12345);

    // Is the smallest circle around p[from..to) at most R? Exact long integers.
    static boolean fits(int[][] p, int from, int to, long R) {
        int[][] s = Arrays.copyOfRange(p, from, to);
        for (int i = s.length - 1; i > 0; i--) {
            int j = GEN.nextInt(i + 1);
            int[] t = s[i];
            s[i] = s[j];
            s[j] = t;
        }
        long ax = s[0][0], ay = s[0][1], d = 1, ux = 0, uy = 0;
        for (int i = 1; i < s.length; i++) {
            long qx = s[i][0] - ax, qy = s[i][1] - ay;
            if (d * (qx * qx + qy * qy) <= 2 * (qx * ux + qy * uy)) continue;
            ax = s[i][0];
            ay = s[i][1];
            d = 1;
            ux = 0;
            uy = 0;
            for (int j = 0; j < i; j++) {
                long bx = s[j][0] - ax, by = s[j][1] - ay, b2 = bx * bx + by * by;
                if (d * b2 <= 2 * (bx * ux + by * uy)) continue;
                d = 2;
                ux = bx;
                uy = by;
                for (int k = 0; k < j; k++) {
                    long cx = s[k][0] - ax, cy = s[k][1] - ay, c2 = cx * cx + cy * cy;
                    if (d * c2 <= 2 * (cx * ux + cy * uy)) continue;
                    d = 2 * (bx * cy - by * cx);
                    ux = cy * b2 - by * c2;
                    uy = bx * c2 - cx * b2;
                    if (d < 0) {
                        d = -d;
                        ux = -ux;
                        uy = -uy;
                    }
                }
            }
            if (ux * ux + uy * uy > R * R * d * d) return false;
        }
        return true;
    }

    // pegs[i] = {x, y} in order, R is the range. Return the number of stations.
    static int fewestStations(int R, int[][] pegs) {
        int n = pegs.length, start = 0, stations = 0;
        while (start < n) {
            int end = start + 1, step = 1;
            while (end + step <= n && fits(pegs, start, end + step, R)) {
                end += step;  // viz: grow
                step *= 2;
            }
            for (step /= 2; step > 0; step /= 2) {
                if (end + step <= n && fits(pegs, start, end + step, R)) {
                    end += step;  // viz: fine
                }
            }
            stations++;  // viz: group
            start = end;
        }
        return stations;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), R = in.nextInt();
        int[][] pegs = new int[n][2];
        for (int i = 0; i < n; i++) {
            pegs[i][0] = in.nextInt();
            pegs[i][1] = in.nextInt();
        }
        System.out.println(fewestStations(R, pegs));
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
