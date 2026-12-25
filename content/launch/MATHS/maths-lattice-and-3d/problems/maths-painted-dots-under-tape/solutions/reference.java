import java.io.*;
import java.util.*;

public class Main {
    // Return the number of lattice points with x + y even on the segment.
    static long dotsUnder(long x1, long y1, long x2, long y2) {
        long dx = x2 - x1, dy = y2 - y1;
        long a = Math.abs(dx), b = Math.abs(dy);
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        long g = a;  // viz: seg
        long first = Math.abs(x1 + y1) % 2;
        if (g == 0) return 1 - first;
        if ((dx / g + dy / g) % 2 == 0) return first == 1 ? 0 : g + 1;
        return first == 1 ? (g + 1) / 2 : g / 2 + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x1 = in.nextLong(), y1 = in.nextLong(), x2 = in.nextLong(), y2 = in.nextLong();
            out.append(dotsUnder(x1, y1, x2, y2)).append('\n');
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
