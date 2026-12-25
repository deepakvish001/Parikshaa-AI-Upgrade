import java.io.*;
import java.util.*;

public class Main {
    static int n, used;
    static long[] px, py;
    static int[][] off, len;
    static long foundX, foundY;

    static void build(long[][] lamps) {
        n = lamps.length;
        px = new long[40 * n + 4];
        py = new long[40 * n + 4];
        off = new int[2][2 * n];
        len = new int[2][2 * n];
        used = 0;
        for (int i = 2 * n - 1; i >= 1; i--) {
            for (int s = 0; s < 2; s++) {
                int start = used;
                off[s][i] = start;
                if (i >= n) {
                    px[used] = lamps[i - n][0];
                    py[used++] = lamps[i - n][1];
                    len[s][i] = 1;
                    continue;
                }
                int a = off[s][2 * i], ae = a + len[s][2 * i], b = off[s][2 * i + 1], be = b + len[s][2 * i + 1];
                long sign = s == 0 ? -1 : 1;
                while (a < ae || b < be) {
                    boolean left = b >= be || (a < ae && (px[a] < px[b] || (px[a] == px[b] && py[a] <= py[b])));
                    int from = left ? a++ : b++;
                    long x = px[from], y = py[from];
                    if (used > start && px[used - 1] == x && py[used - 1] == y) continue;
                    while (used - start > 1) {
                        long ox = px[used - 2], oy = py[used - 2];
                        if (sign * ((px[used - 1] - ox) * (y - oy) - (py[used - 1] - oy) * (x - ox)) > 0) break;
                        used--;
                    }
                    px[used] = x;
                    py[used++] = y;
                }
                len[s][i] = used - start;
            }
        }
    }

    static void support(int[] nodes, int count, long vx, long vy) {
        long ux = -vx, uy = -vy, best = Long.MAX_VALUE;
        int s = uy >= 0 ? 0 : 1;
        for (int k = 0; k < count; k++) {
            int base = off[s][nodes[k]], lo = 0, hi = len[s][nodes[k]] - 1;
            if (uy == 0) {
                lo = ux > 0 ? hi : 0;
            } else {
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (ux * (px[base + mid + 1] - px[base + mid]) + uy * (py[base + mid + 1] - py[base + mid]) > 0) lo = mid + 1;
                    else hi = mid;
                }
            }
            long value = vx * px[base + lo] + vy * py[base + lo];
            if (value < best) {
                best = value;
                foundX = px[base + lo];
                foundY = py[base + lo];
            }
        }
    }

    static double gapTo(long ax, long ay, long bx, long by) {
        long dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy, t = -(ax * dx + ay * dy);
        if (t <= 0) return (double) (ax * ax + ay * ay);
        if (t >= length) return (double) (bx * bx + by * by);
        double c = (double) (ax * by - ay * bx);
        return c * c / (double) length;
    }

    static double closestDistance(int[] nodes, int count, long ax, long ay) {
        long bx = 0, by = 0;
        boolean two = false;
        while (true) {
            if (!two) {
                if (ax == 0 && ay == 0) return 0;
                support(nodes, count, ax, ay);  // viz: corner
                if (foundX * ax + foundY * ay >= ax * ax + ay * ay) return Math.hypot(ax, ay);
                bx = foundX;
                by = foundY;
                two = true;
                continue;
            }
            long dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy, t = -(ax * dx + ay * dy);
            if (t <= 0) {
                two = false;
                continue;
            }
            if (t >= length) {
                ax = bx;
                ay = by;
                two = false;
                continue;
            }
            long turn = ax * by - ay * bx;
            if (turn == 0) return 0;
            long nx = turn > 0 ? dy : -dy, ny = turn > 0 ? -dx : dx, height = Math.abs(turn);
            support(nodes, count, nx, ny);  // viz: edge
            long wx = foundX, wy = foundY;
            if (nx * wx + ny * wy >= height) return (double) height / Math.sqrt((double) length);
            long bw = bx * wy - by * wx, wa = wx * ay - wy * ax;
            if ((turn > 0 && bw >= 0 && wa >= 0) || (turn < 0 && bw <= 0 && wa <= 0)) return 0;
            if (gapTo(ax, ay, wx, wy) > gapTo(bx, by, wx, wy)) {
                ax = bx;
                ay = by;
            }
            bx = wx;
            by = wy;
        }
    }

    // lamps: points {x, y}; nights: pairs {l, r}, 1-indexed. Return one distance for each night.
    static double[] farthestSpots(long[][] lamps, int[][] nights) {
        build(lamps);
        double[] answers = new double[nights.length];
        int[] nodes = new int[64];
        for (int k = 0; k < nights.length; k++) {
            int l = nights[k][0], r = nights[k][1], count = 0;
            for (int lo = l - 1 + n, hi = r + n; lo < hi; lo >>= 1, hi >>= 1) {
                if ((lo & 1) == 1) nodes[count++] = lo++;
                if ((hi & 1) == 1) nodes[count++] = --hi;
            }
            answers[k] = 2 * closestDistance(nodes, count, lamps[l - 1][0], lamps[l - 1][1]);  // viz: night
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[][] lamps = new long[n][2];
        for (long[] p : lamps) {
            p[0] = in.nextLong();
            p[1] = in.nextLong();
        }
        int[][] nights = new int[q][2];
        for (int[] p : nights) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (double d : farthestSpots(lamps, nights)) out.append(d).append('\n');
        System.out.print(out);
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
