import java.io.*;
import java.util.*;

public class Main {
    // one direction turned into the first quadrant, with the parity of the turns in the last bit
    static long directionKey(long dx, long dy) {
        long a = Math.abs(dx), b = Math.abs(dy);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        dx /= a;
        dy /= a;
        int turns = 0;
        while (!(dx > 0 && dy >= 0)) {
            long t = dx;
            dx = dy;
            dy = -t;
            turns ^= 1;
        }
        return (dx << 32) | (dy << 1) | turns;
    }

    // poles are (x[i], y[i]). Return {total, best pole, its count}.
    static long[] rightCorners(int n, long[] x, long[] y) {
        long total = 0, pole = 1, best = 0;
        long[] keys = new long[n - 1];
        for (int i = 0; i < n; i++) {
            int size = 0;
            for (int j = 0; j < n; j++)
                if (j != i) keys[size++] = directionKey(x[j] - x[i], y[j] - y[i]);
            java.util.Arrays.sort(keys);
            long here = 0;
            int at = 0;
            while (at < size) {
                long[] countOf = new long[2];
                int end = at;
                while (end < size && (keys[end] >> 1) == (keys[at] >> 1)) countOf[(int) (keys[end++] & 1)]++;
                here += countOf[0] * countOf[1];
                at = end;
            }
            total += here;  // viz: corner
            if (here > best) {
                best = here;
                pole = i + 1;
            }
        }
        return new long[] {total, pole, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        long[] y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] r = rightCorners(n, x, y);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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
