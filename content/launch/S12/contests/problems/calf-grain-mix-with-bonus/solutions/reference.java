import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        a = Math.abs(a);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // grains: {protein, price}. days: {L, R, s}. Return {p, d} for each day, {0, 0} when no mix fits.
    static long[][] cheapestMix(int[][] grains, int[][] days) {
        long[] order = new long[grains.length];
        for (int i = 0; i < grains.length; i++) order[i] = grains[i][0] * 10000000L + grains[i][1];
        Arrays.sort(order);
        long[] xs = new long[grains.length], ys = new long[grains.length];
        int m = 0;
        for (long key : order) {
            long x = key / 10000000L, y = key % 10000000L;
            if (m > 0 && xs[m - 1] == x) continue;
            while (m > 1 && (xs[m - 1] - xs[m - 2]) * (y - ys[m - 2]) <= (ys[m - 1] - ys[m - 2]) * (x - xs[m - 2])) m--;
            xs[m] = x;
            ys[m] = y;
            m++;
        }
        long[][] answers = new long[days.length][2];
        for (int j = 0; j < days.length; j++) {
            long low = Math.max(days[j][0], xs[0]), high = Math.min(days[j][1], xs[m - 1]), s = days[j][2];
            if (low > high) continue;
            int lo = 0, hi = m - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ys[mid + 1] - ys[mid] >= s * (xs[mid + 1] - xs[mid])) hi = mid;
                else lo = mid + 1;
            }
            long t = xs[lo];  // viz: corner
            t = Math.min(Math.max(t, low), high);
            int a = 0, b = m - 1;
            while (a < b) {
                int mid = (a + b + 1) / 2;
                if (xs[mid] <= t) a = mid;
                else b = mid - 1;
            }
            long p = ys[a] - s * t, d = 1;
            if (xs[a] < t) {
                d = xs[a + 1] - xs[a];
                p = (ys[a] - s * t) * d + (ys[a + 1] - ys[a]) * (t - xs[a]);
            }
            long g = common(p, d);
            answers[j][0] = p / g; answers[j][1] = d / g;  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] grains = new int[n][2];
        for (int i = 0; i < n; i++) {
            grains[i][0] = in.nextInt();
            grains[i][1] = in.nextInt();
        }
        int[][] days = new int[q][3];
        for (int j = 0; j < q; j++)
            for (int k = 0; k < 3; k++) days[j][k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] a : cheapestMix(grains, days)) {
            if (a[1] == 0) out.append("-1\n");
            else out.append(a[0]).append(' ').append(a[1]).append('\n');
        }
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
