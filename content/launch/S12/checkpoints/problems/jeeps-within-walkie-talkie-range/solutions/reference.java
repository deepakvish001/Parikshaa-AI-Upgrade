import java.io.*;
import java.util.*;

public class Main {
    // start is {x, y}; each leg is {t, vx, vy}. Return the total time within reach.
    static double talkTime(long reach, long[] startA, long[][] a, long[] startB, long[][] b) {
        long px = startB[0] - startA[0], py = startB[1] - startA[1];
        int i = 0, j = 0;
        long leftA = a[0][0], leftB = b[0][0];
        double total = 0;
        while (i < a.length || j < b.length) {
            long step = Math.min(i < a.length ? leftA : 1000000000L, j < b.length ? leftB : 1000000000L);
            long vx = (j < b.length ? b[j][1] : 0) - (i < a.length ? a[i][1] : 0);
            long vy = (j < b.length ? b[j][2] : 0) - (i < a.length ? a[i][2] : 0);
            long speed = vx * vx + vy * vy;
            if (speed == 0) {
                if (px * px + py * py <= reach * reach) total += step;
            } else {
                long cross = px * vy - py * vx;
                long room = speed * reach * reach - cross * cross;
                if (room > 0) {
                    double middle = -(double) (px * vx + py * vy);
                    double root = Math.sqrt((double) room);
                    double low = Math.max(0.0, (middle - root) / speed);
                    double high = Math.min((double) step, (middle + root) / speed);
                    total += Math.max(0.0, high - low);
                }
            }
            px += vx * step; py += vy * step;  // viz: piece
            if (i < a.length) {
                leftA -= step;
                if (leftA == 0) {
                    i++;
                    leftA = i < a.length ? a[i][0] : 0;
                }
            }
            if (j < b.length) {
                leftB -= step;
                if (leftB == 0) {
                    j++;
                    leftB = j < b.length ? b[j][0] : 0;
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long reach = in.nextLong();
        long[][] start = new long[2][];
        long[][][] legs = new long[2][][];
        for (int s = 0; s < 2; s++) {
            start[s] = new long[] {in.nextLong(), in.nextLong()};
            int count = in.nextInt();
            legs[s] = new long[count][];
            for (int i = 0; i < count; i++) legs[s][i] = new long[] {in.nextLong(), in.nextLong(), in.nextLong()};
        }
        System.out.printf("%.6f%n", talkTime(reach, start[0], legs[0], start[1], legs[1]));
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
