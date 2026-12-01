import java.io.*;
import java.util.*;

public class Main {
    // One over is 6 balls, so the spell o.b is 6 * o + b balls.
    static long totalBalls(long[] overs, long[] balls) {
        long total = 0;
        for (int i = 0; i < overs.length; i++) {
            total += 6 * overs[i] + balls[i];  // viz: add
        }
        return total;
    }

    // Back to cricket notation: full overs, a dot, then the balls left over (0..5).
    static String asOvers(long total) {
        long full = total / 6;  // viz: full
        long left = total % 6;  // viz: left
        return full + "." + left;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[] overs = new long[k], balls = new long[k];
        for (int i = 0; i < k; i++) {
            overs[i] = in.nextLong();
            balls[i] = in.nextLong();
        }
        System.out.println(asOvers(totalBalls(overs, balls)));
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
