import java.io.*;
import java.util.*;

public class Main {
    // A-B is the channel, (x[i], y[i]) the walk. Return the number of side changes.
    static int countCrossings(long ax, long ay, long bx, long by, long[] x, long[] y) {
        long dx = bx - ax, dy = by - ay;
        int total = 0, last = 0;
        for (int i = 0; i < x.length; i++) {
            long c = dx * (y[i] - ay) - dy * (x[i] - ax);
            int side = Long.signum(c);
            if (side != 0) {
                if (last * side < 0) total++;
                last = side;  // viz: step
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long ax = in.nextLong(), ay = in.nextLong(), bx = in.nextLong(), by = in.nextLong();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(countCrossings(ax, ay, bx, by, x, y));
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
