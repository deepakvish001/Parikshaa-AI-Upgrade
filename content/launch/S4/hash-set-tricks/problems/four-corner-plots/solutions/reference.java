import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] pts = new long[n][2];
        for (int p = 0; p < n; p++) {
            pts[p][0] = in.nextLong();
            pts[p][1] = in.nextLong();
        }
        final long B = 1000000001L;              // every y is below B, so x * B + y is a unique key
        HashSet<Long> have = new HashSet<>(4 * n + 4);   // all pegs, 1 number per peg
        for (long[] pt : pts) have.add(pt[0] * B + pt[1]);
        Arrays.sort(pts, (u, v) -> u[0] != v[0] ? Long.compare(u[0], v[0]) : Long.compare(u[1], v[1]));
        long ans = 0;
        for (int p = 0; p < n; p++) {
            long x1 = pts[p][0], y1 = pts[p][1];   // viz: corner
            for (int q = p + 1; q < n; q++) {
                long x2 = pts[q][0], y2 = pts[q][1];
                // (x1, y1) is the lower-left corner and (x2, y2) the upper-right one;
                // the plot exists when the other 2 corners are pegs too
                if (x2 > x1 && y2 > y1 && have.contains(x1 * B + y2) && have.contains(x2 * B + y1)) {
                    ans++;   // viz: plot
                }
            }
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
