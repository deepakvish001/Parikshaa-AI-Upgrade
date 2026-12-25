import java.io.*;
import java.util.*;

public class Main {
    static long[][] chainOf(long[][] points, int sign) {
        long[][] best = new long[points.length][];
        int count = 0;
        for (long[] p : points) {
            if (count == 0 || best[count - 1][0] != p[0]) best[count++] = p;
            else if (sign * p[1] < sign * best[count - 1][1]) best[count - 1] = p;
        }
        long[][] hull = new long[count][];
        int size = 0;
        for (int i = 0; i < count; i++) {
            long[] p = best[i];
            while (size > 1) {
                long[] a = hull[size - 2], c = hull[size - 1];
                long turn = (c[0] - a[0]) * (p[1] - a[1]) - (c[1] - a[1]) * (p[0] - a[0]);
                if (sign * turn > 0) break;
                size--;
            }
            hull[size++] = p;
        }
        return Arrays.copyOf(hull, size);
    }
    static long[] cutAt(long[][] hull, long s) {
        int lo = 0, hi = hull.length - 2;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (hull[mid][0] <= s) lo = mid;
            else hi = mid - 1;
        }
        long a = hull[lo][0], b = hull[lo][1], c = hull[lo + 1][0], d = hull[lo + 1][1];
        return new long[] {b * (c - a) + (d - b) * (s - a), c - a};
    }

    // cloud[i] = {x, y}, counter-clockwise. Return the first wet minute of each lamp, or -1.
    static long[] firstWet(long[][] cloud, long vx, long vy, long[][] lamps) {
        long[][] points = new long[cloud.length][];
        for (int i = 0; i < cloud.length; i++) {
            long x = cloud[i][0], y = cloud[i][1];
            points[i] = new long[] {vx * y - vy * x, vx * x + vy * y};
        }
        Arrays.sort(points, (p, r) -> p[0] != r[0] ? Long.compare(p[0], r[0]) : Long.compare(p[1], r[1]));
        long[][] low = chainOf(points, 1), high = chainOf(points, -1);
        long speed = vx * vx + vy * vy;
        long[] answers = new long[lamps.length];
        for (int j = 0; j < lamps.length; j++) {
            long x = lamps[j][0], y = lamps[j][1];
            long s = vx * y - vy * x, u = vx * x + vy * y;
            long answer = -1;
            if (low[0][0] <= s && s <= low[low.length - 1][0]) {
                long[] bottom = cutAt(low, s), top = cutAt(high, s);
                long first = Math.max(0, -Math.floorDiv(top[0] - u * top[1], speed * top[1]));
                long last = Math.floorDiv(u * bottom[1] - bottom[0], speed * bottom[1]);
                if (first <= last) answer = first;
            }
            answers[j] = answer;  // viz: lamp
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long vx = in.nextLong();
        long vy = in.nextLong();
        long[][] cloud = new long[n][];
        for (int i = 0; i < n; i++) cloud[i] = new long[] {in.nextLong(), in.nextLong()};
        long[][] lamps = new long[q][];
        for (int i = 0; i < q; i++) lamps[i] = new long[] {in.nextLong(), in.nextLong()};
        StringBuilder out = new StringBuilder();
        for (long answer : firstWet(cloud, vx, vy, lamps)) out.append(answer).append('\n');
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
