import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // Lamp i is at (x[i], y[i]) with height h[i]. Return how many lamps are seen.
    static int countSeen(long[] x, long[] y, int[] h) {
        long[][] lamps = new long[x.length][];
        for (int i = 0; i < x.length; i++) {
            long g = common(Math.abs(x[i]), Math.abs(y[i]));
            lamps[i] = new long[] {x[i] / g, y[i] / g, g, h[i]};
        }
        Arrays.sort(lamps, (p, q) -> p[0] != q[0] ? Long.compare(p[0], q[0])
                : p[1] != q[1] ? Long.compare(p[1], q[1]) : Long.compare(p[2], q[2]));
        int seen = 0;
        long tallest = 0;
        for (int i = 0; i < lamps.length; i++) {
            if (i == 0 || lamps[i][0] != lamps[i - 1][0] || lamps[i][1] != lamps[i - 1][1]) tallest = 0;
            if (lamps[i][3] > tallest) seen++;
            tallest = Math.max(tallest, lamps[i][3]);  // viz: look
        }
        return seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
            h[i] = in.nextInt();
        }
        System.out.println(countSeen(x, y, h));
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
