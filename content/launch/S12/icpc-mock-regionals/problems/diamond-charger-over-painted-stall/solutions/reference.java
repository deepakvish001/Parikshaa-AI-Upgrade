import java.io.*;
import java.util.*;

public class Main {
    // Return twice the area shared by the mat and the stall.
    static long sharedArea(long cx, long cy, long r, long x1, long y1, long x2, long y2) {
        long total = 0;
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                long dx = (i > 0 ? x2 : x1) - cx, dy = (j > 0 ? y2 : y1) - cy;
                long a = Math.min(Math.abs(dx), r), b = Math.min(Math.abs(dy), r);
                long over = Math.max(0, a + b - r);
                long part = 2 * a * b - over * over;
                int sign = (i > 0 ? 1 : -1) * (j > 0 ? 1 : -1) * (dx >= 0 ? 1 : -1) * (dy >= 0 ? 1 : -1);
                total += sign * part;  // viz: corner
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long cx = in.nextLong(), cy = in.nextLong(), r = in.nextLong();
            long x1 = in.nextLong(), y1 = in.nextLong(), x2 = in.nextLong(), y2 = in.nextLong();
            out.append(sharedArea(cx, cy, r, x1, y1, x2, y2)).append('\n');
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
